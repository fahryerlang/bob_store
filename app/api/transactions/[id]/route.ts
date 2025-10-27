import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getCurrentUser } from '@/lib/auth'
import { TransactionStatus } from '@/lib/types'

// GET - Get single transaction
export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const { id } = await params
    const transaction = await prisma.transaction.findUnique({
      where: { id },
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
    })

    if (!transaction) {
      return NextResponse.json(
        { error: 'Transaction not found' },
        { status: 404 }
      )
    }

    // Check if user has permission to view this transaction
    if (
      user.role === 'PEMBELI' &&
      transaction.pembeliId !== user.id
    ) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    return NextResponse.json(transaction)
  } catch (error) {
    console.error('Error fetching transaction:', error)
    return NextResponse.json(
      { error: 'Failed to fetch transaction' },
      { status: 500 }
    )
  }
}

// PUT - Update transaction (for processing payment or cancelling)
export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const user = await getCurrentUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }

    const { id } = await params
    const body = await req.json()
    const { jumlahBayar, status } = body

    const existingTransaction = await prisma.transaction.findUnique({
      where: { id },
    })

    if (!existingTransaction) {
      return NextResponse.json(
        { error: 'Transaction not found' },
        { status: 404 }
      )
    }

    let updateData: any = {}

    // Process payment (kasir/admin)
    if (jumlahBayar !== undefined) {
      if (user.role !== 'KASIR' && user.role !== 'ADMIN') {
        return NextResponse.json(
          { error: 'Only kasir can process payments' },
          { status: 403 }
        )
      }

      const bayar = parseFloat(jumlahBayar)
      const total = parseFloat(existingTransaction.total.toString())

      if (bayar < total) {
        return NextResponse.json(
          { error: 'Payment amount is less than total' },
          { status: 400 }
        )
      }

      updateData.jumlahBayar = bayar
      updateData.kembalian = bayar - total
      updateData.status = TransactionStatus.COMPLETED
      updateData.kasirId = user.id
    }

    // Update status
    if (status) {
      updateData.status = status
    }

    const transaction = await prisma.transaction.update({
      where: { id },
      data: updateData,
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

    return NextResponse.json(transaction)
  } catch (error: any) {
    console.error('Error updating transaction:', error)
    return NextResponse.json(
      { error: 'Failed to update transaction' },
      { status: 500 }
    )
  }
}
