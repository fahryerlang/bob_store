'use client'

import { useEffect, useState } from 'react'
import { Plus, Minus, Trash2, ShoppingCart } from 'lucide-react'
import toast from 'react-hot-toast'

interface Product {
  id: string
  nama: string
  harga: number
  stok: number
  satuan: string
}

interface CartItem extends Product {
  quantity: number
}

interface User {
  id: string
  nama: string
  email: string
  isMember: boolean
}

export default function KasirPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [cart, setCart] = useState<CartItem[]>([])
  const [customers, setCustomers] = useState<User[]>([])
  const [selectedCustomer, setSelectedCustomer] = useState<string>('')
  const [jumlahBayar, setJumlahBayar] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchProducts()
    fetchCustomers()
  }, [])

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products')
      const data = await response.json()
      setProducts(data.filter((p: Product) => p.stok > 0))
    } catch (error) {
      toast.error('Gagal memuat produk')
    }
  }

  const fetchCustomers = async () => {
    try {
      const response = await fetch('/api/users')
      const data = await response.json()
      setCustomers(data.filter((u: User) => u.isMember))
    } catch (error) {
      console.error('Error fetching customers:', error)
    }
  }

  const addToCart = (product: Product) => {
    const existing = cart.find((item) => item.id === product.id)
    if (existing) {
      if (existing.quantity >= product.stok) {
        toast.error('Stok tidak mencukupi')
        return
      }
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      )
    } else {
      setCart([...cart, { ...product, quantity: 1 }])
    }
  }

  const updateQuantity = (productId: string, delta: number) => {
    setCart(
      cart
        .map((item) => {
          if (item.id === productId) {
            const newQuantity = item.quantity + delta
            if (newQuantity <= 0) return null
            if (newQuantity > item.stok) {
              toast.error('Stok tidak mencukupi')
              return item
            }
            return { ...item, quantity: newQuantity }
          }
          return item
        })
        .filter((item) => item !== null) as CartItem[]
    )
  }

  const removeFromCart = (productId: string) => {
    setCart(cart.filter((item) => item.id !== productId))
  }

  const calculateTotal = () => {
    return cart.reduce(
      (sum, item) => sum + parseFloat(item.harga.toString()) * item.quantity,
      0
    )
  }

  const calculateKembalian = () => {
    const total = calculateTotal()
    const bayar = parseFloat(jumlahBayar) || 0
    return bayar - total
  }

  const handleCheckout = async () => {
    if (cart.length === 0) {
      toast.error('Keranjang masih kosong')
      return
    }

    const bayar = parseFloat(jumlahBayar)
    const total = calculateTotal()

    if (!bayar || bayar < total) {
      toast.error('Jumlah bayar kurang dari total')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart.map((item) => ({
            productId: item.id,
            quantity: item.quantity,
          })),
          pembeliId: selectedCustomer || null,
          jumlahBayar: bayar,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        toast.success('Transaksi berhasil!')
        
        // Print receipt (in real app, this would trigger printer)
        console.log('Transaction:', data)
        
        // Reset
        setCart([])
        setSelectedCustomer('')
        setJumlahBayar('')
        fetchProducts()
      } else {
        const error = await response.json()
        toast.error(error.error || 'Gagal memproses transaksi')
      }
    } catch (error) {
      toast.error('Terjadi kesalahan')
    } finally {
      setLoading(false)
    }
  }

  const filteredProducts = products.filter((product) =>
    product.nama.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const total = calculateTotal()
  const kembalian = calculateKembalian()

  return (
    <div className="p-8 h-screen overflow-hidden">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Point of Sale</h1>

      <div className="grid grid-cols-3 gap-6 h-[calc(100vh-150px)]">
        {/* Products List */}
        <div className="col-span-2 bg-white rounded-lg shadow p-6 overflow-hidden flex flex-col">
          <div className="mb-4">
            <input
              type="text"
              placeholder="Cari produk..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div className="grid grid-cols-3 gap-4 overflow-y-auto flex-1">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => addToCart(product)}
                className="border border-gray-200 rounded-lg p-4 hover:border-blue-500 cursor-pointer transition"
              >
                <h3 className="font-semibold text-gray-900 mb-2">{product.nama}</h3>
                <p className="text-blue-600 font-bold mb-1">
                  Rp {parseFloat(product.harga.toString()).toLocaleString('id-ID')}
                </p>
                <p className="text-sm text-gray-500">
                  Stok: {product.stok} {product.satuan}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Cart & Checkout */}
        <div className="bg-white rounded-lg shadow p-6 flex flex-col">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <ShoppingCart className="h-5 w-5" />
            Keranjang
          </h2>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Pelanggan (Opsional)
            </label>
            <select
              value={selectedCustomer}
              onChange={(e) => setSelectedCustomer(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Umum</option>
              {customers.map((customer) => (
                <option key={customer.id} value={customer.id}>
                  {customer.nama} {customer.isMember ? '(Member)' : ''}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1 overflow-y-auto mb-4 space-y-2">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between p-2 bg-gray-50 rounded"
              >
                <div className="flex-1">
                  <p className="font-medium text-sm">{item.nama}</p>
                  <p className="text-sm text-gray-600">
                    Rp {parseFloat(item.harga.toString()).toLocaleString('id-ID')}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => updateQuantity(item.id, -1)}
                    className="p-1 hover:bg-gray-200 rounded"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="w-8 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, 1)}
                    className="p-1 hover:bg-gray-200 rounded"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="p-1 hover:bg-red-100 text-red-600 rounded ml-2"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
            {cart.length === 0 && (
              <p className="text-center text-gray-500 py-8">Keranjang kosong</p>
            )}
          </div>

          <div className="border-t pt-4 space-y-3">
            <div className="flex justify-between text-lg font-bold">
              <span>Total:</span>
              <span>Rp {total.toLocaleString('id-ID')}</span>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Jumlah Bayar
              </label>
              <input
                type="number"
                value={jumlahBayar}
                onChange={(e) => setJumlahBayar(e.target.value)}
                placeholder="0"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {jumlahBayar && (
              <div className="flex justify-between text-lg">
                <span>Kembalian:</span>
                <span className={kembalian < 0 ? 'text-red-600' : 'text-green-600'}>
                  Rp {kembalian.toLocaleString('id-ID')}
                </span>
              </div>
            )}

            <button
              onClick={handleCheckout}
              disabled={loading || cart.length === 0}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Memproses...' : 'Proses Pembayaran'}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
