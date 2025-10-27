'use client'

import { useEffect, useState } from 'react'
import { Package, Users, ShoppingCart, TrendingUp } from 'lucide-react'

interface DashboardStats {
  totalProducts: number
  totalUsers: number
  totalTransactions: number
  totalRevenue: number
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalProducts: 0,
    totalUsers: 0,
    totalTransactions: 0,
    totalRevenue: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [productsRes, usersRes, transactionsRes] = await Promise.all([
          fetch('/api/products'),
          fetch('/api/users'),
          fetch('/api/transactions'),
        ])

        const products = await productsRes.json()
        const users = await usersRes.json()
        const transactions = await transactionsRes.json()

        const revenue = transactions
          .filter((t: any) => t.status === 'COMPLETED')
          .reduce((sum: number, t: any) => sum + parseFloat(t.total), 0)

        setStats({
          totalProducts: Array.isArray(products) ? products.length : 0,
          totalUsers: Array.isArray(users) ? users.length : 0,
          totalTransactions: Array.isArray(transactions) ? transactions.filter((t: any) => t.status === 'COMPLETED').length : 0,
          totalRevenue: revenue,
        })
      } catch (error) {
        console.error('Error fetching stats:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [])

  const statCards = [
    {
      name: 'Total Produk',
      value: stats.totalProducts,
      icon: Package,
      color: 'bg-blue-500',
    },
    {
      name: 'Total Pengguna',
      value: stats.totalUsers,
      icon: Users,
      color: 'bg-green-500',
    },
    {
      name: 'Total Transaksi',
      value: stats.totalTransactions,
      icon: ShoppingCart,
      color: 'bg-purple-500',
    },
    {
      name: 'Total Pendapatan',
      value: `Rp ${stats.totalRevenue.toLocaleString('id-ID')}`,
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
  ]

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat) => {
          const Icon = stat.icon
          return (
            <div
              key={stat.name}
              className="bg-white rounded-lg shadow p-6 border border-gray-200"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-2">
                    {stat.value}
                  </p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-8 bg-white rounded-lg shadow p-6 border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Selamat Datang di BobStore</h2>
        <p className="text-gray-600">
          Gunakan menu navigasi di sebelah kiri untuk mengakses fitur-fitur yang tersedia.
        </p>
      </div>
    </div>
  )
}
