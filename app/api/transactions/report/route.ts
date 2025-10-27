import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { requireRole } from '@/lib/auth'

// GET - Sales report
export async function GET(req: NextRequest) {
  try {
    await requireRole(['ADMIN', 'KASIR'])

    const { searchParams } = new URL(req.url)
    const startDate = searchParams.get('startDate')
    const endDate = searchParams.get('endDate')

    const where: any = {
      status: 'COMPLETED',
    }

    if (startDate || endDate) {
      where.createdAt = {}
      if (startDate) where.createdAt.gte = new Date(startDate)
      if (endDate) where.createdAt.lte = new Date(endDate)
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

    // Calculate summary
    const totalRevenue = transactions.reduce(
      (sum: number, t: any) => sum + parseFloat(t.total.toString()),
      0
    )
    const totalTransactions = transactions.length

    // Product sales summary
    const productSales: Record<string, any> = {}
    transactions.forEach((transaction: any) => {
      transaction.items.forEach((item: any) => {
        if (!productSales[item.productId]) {
          productSales[item.productId] = {
            productId: item.productId,
            productName: item.product.nama,
            totalQuantity: 0,
            totalRevenue: 0,
          }
        }
        productSales[item.productId].totalQuantity += item.quantity
        productSales[item.productId].totalRevenue +=
          item.quantity * parseFloat(item.hargaSaatBeli.toString())
      })
    })

    return NextResponse.json({
      summary: {
        totalRevenue,
        totalTransactions,
      },
      transactions,
      productSales: Object.values(productSales),
    })
  } catch (error: any) {
    console.error('Error generating report:', error)
    if (error.message === 'Unauthorized') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 })
    }
    return NextResponse.json(
      { error: 'Failed to generate report' },
      { status: 500 }
    )
  }
}
