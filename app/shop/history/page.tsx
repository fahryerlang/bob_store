'use client'

import { useEffect, useState } from 'react'
import { Package, Calendar } from 'lucide-react'
import toast from 'react-hot-toast'

interface Transaction {
  id: string
  total: number
  status: string
  createdAt: string
  items: Array<{
    quantity: number
    hargaSaatBeli: number
    product: {
      nama: string
    }
  }>
}

export default function HistoryPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [loading, setLoading] = useState(true)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  useEffect(() => {
    fetchTransactions()
  }, [])

  const fetchTransactions = async () => {
    try {
      const response = await fetch('/api/transactions')
      const data = await response.json()
      setTransactions(data)
    } catch (error) {
      toast.error('Gagal memuat riwayat transaksi')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-2">Riwayat Transaksi</h1>
      <p className="text-gray-600 mb-8">Lihat semua transaksi pembelian Anda</p>

      {transactions.length === 0 ? (
        <div className="bg-white rounded-lg shadow p-12 text-center">
          <Package className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">Belum ada transaksi</p>
          <p className="text-gray-400 mt-2">Mulai berbelanja sekarang!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {transactions.map((transaction) => (
            <div
              key={transaction.id}
              className="bg-white rounded-lg shadow overflow-hidden"
            >
              <div
                onClick={() =>
                  setExpandedId(expandedId === transaction.id ? null : transaction.id)
                }
                className="p-6 cursor-pointer hover:bg-gray-50 transition"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="h-5 w-5 text-gray-400" />
                      <span className="text-sm text-gray-600">
                        {new Date(transaction.createdAt).toLocaleDateString('id-ID', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          transaction.status === 'COMPLETED'
                            ? 'bg-green-100 text-green-800'
                            : transaction.status === 'PENDING'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}
                      >
                        {transaction.status === 'COMPLETED'
                          ? 'Selesai'
                          : transaction.status === 'PENDING'
                          ? 'Menunggu Pembayaran'
                          : 'Dibatalkan'}
                      </span>
                      <span className="text-sm text-gray-600">
                        {transaction.items.length} item
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 mb-1">Total</p>
                    <p className="text-2xl font-bold text-blue-600">
                      Rp {parseFloat(transaction.total.toString()).toLocaleString('id-ID')}
                    </p>
                  </div>
                </div>
              </div>

              {expandedId === transaction.id && (
                <div className="border-t border-gray-200 p-6 bg-gray-50">
                  <h3 className="font-semibold text-gray-900 mb-4">Detail Pesanan</h3>
                  <div className="space-y-3">
                    {transaction.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex justify-between items-center bg-white p-4 rounded-lg"
                      >
                        <div>
                          <p className="font-medium text-gray-900">
                            {item.product.nama}
                          </p>
                          <p className="text-sm text-gray-600">
                            Jumlah: {item.quantity} × Rp{' '}
                            {parseFloat(item.hargaSaatBeli.toString()).toLocaleString('id-ID')}
                          </p>
                        </div>
                        <p className="font-semibold text-gray-900">
                          Rp{' '}
                          {(
                            item.quantity * parseFloat(item.hargaSaatBeli.toString())
                          ).toLocaleString('id-ID')}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
