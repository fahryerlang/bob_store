import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getCurrentUser, requireRole } from '@/lib/auth'
import { TransactionStatus } from '@/lib/types'

// GET - List transactions with filters
export async function GET(req: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const { searchParams } = new URL(req.url)
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')
    const pembeliId = searchParams.get('pembeliId')
    const productId = searchParams.get('productId')

    // Build where clause based on filters
    const where: any = {}

    // Role-based filtering
    if (user.role === 'PEMBELI') {
      // Pembeli hanya bisa lihat transaksi mereka sendiri
      where.pembeliId = user.id
    }

    // Date filters
    if (startDate || endDate) {
      where.createdAt = {}
      if (startDate) where.createdAt.gte = new Date(startDate)
      if (endDate) where.createdAt.lte = new Date(endDate)
    }

    // Pembeli filter (admin/kasir)
    if (pembeliId && user.role !== 'PEMBELI') {
      where.pembeliId = pembeliId
    }

    // Product filter
    if (productId) {
      where.items = {
        some: {
          productId,
        },
      }
    }

    const transactions = await prisma.transaction.findMany({
      where,
      include: {
        items: {
          include: {
            product: true,
          },
        },
        pembeli: {
          select: {
            id: true,
            nama: true,
            email: true,
            isMember: true,
          },
        },
        kasir: {
          select: {
            id: true,
            nama: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    })

    return NextResponse.json(transactions)
  } catch (error: any) {
    console.error('Error fetching transactions:', error)
    return NextResponse.json(
      { error: 'Failed to fetch transactions' },
      { status: 500 }
    )
  }
}

// POST - Create new transaction
export async function POST(req: NextRequest) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const body = await req.json()
    const { items, pembeliId, jumlahBayar } = body

    if (!items || items.length === 0) {
      return NextResponse.json(
        { error: 'Items are required' },
        { status: 400 }
      )
    }

    // Calculate total
    let total = 0
    const orderItems = []

    for (const item of items) {
      const product = await prisma.product.findUnique({
        where: { id: item.productId },
      })

      if (!product) {
        return NextResponse.json(
          { error: `Product ${item.productId} not found` },
          { status: 404 }
        )
      }

      if (product.stok < item.quantity) {
        return NextResponse.json(
          { error: `Insufficient stock for ${product.nama}` },
          { status: 400 }
        )
      }

      const itemTotal = parseFloat(product.harga.toString()) * item.quantity
      total += itemTotal

      orderItems.push({
        productId: product.id,
        quantity: item.quantity,
        hargaSaatBeli: product.harga,
      })
    }

    // Determine status and calculate kembalian
    let status = TransactionStatus.PENDING
    let kembalian = null

    if (jumlahBayar !== undefined) {
      // Kasir processing transaction
      if (user.role !== 'KASIR' && user.role !== 'ADMIN') {
        return NextResponse.json(
          { error: 'Only kasir can process payments' },
          { status: 403 }
        )
      }
      
      const bayar = parseFloat(jumlahBayar)
      if (bayar < total) {
        return NextResponse.json(
          { error: 'Payment amount is less than total' },
          { status: 400 }
        )
      }

      kembalian = bayar - total
      status = TransactionStatus.COMPLETED
    }

    // Create transaction
    const transaction = await prisma.transaction.create({
      data: {
        total,
        jumlahBayar: jumlahBayar ? parseFloat(jumlahBayar) : null,
        kembalian,
        status,
        pembeliId: pembeliId || (user.role === 'PEMBELI' ? user.id : null),
        kasirId: user.role === 'KASIR' || user.role === 'ADMIN' ? user.id : null,
        items: {
          create: orderItems,
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        pembeli: true,
        kasir: true,
      },
    })

    // Update stock
    for (const item of items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: {
          stok: {
            decrement: item.quantity,
          },
        },
      })
    }

    return NextResponse.json(transaction, { status: 201 })
  } catch (error: any) {
    console.error('Error creating transaction:', error)
    return NextResponse.json(
      { error: 'Failed to create transaction' },
      { status: 500 }
    )
  }
}
