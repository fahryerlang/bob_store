'use client'

import { useUser } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'

interface Product {
  id: string
  nama: string
  harga: number
  stok: number
  satuan: string
  deskripsi?: string | null
  imageUrl?: string | null
}

export default function Home() {
  const { isSignedIn, user } = useUser()
  const router = useRouter()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch('/api/products')
        if (response.ok) {
          const data = await response.json()
          setProducts(data)
        }
      } catch (error) {
        console.error('Error fetching products:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  const handleShopNow = () => {
    if (isSignedIn) {
      router.push('/shop')
    } else {
      router.push('/sign-up')
    }
  }

  const handleDashboard = () => {
    router.push('/dashboard')
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-900 via-blue-900 to-slate-900">
      <nav className="bg-white/10 backdrop-blur-md border-b border-white/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-2xl font-bold text-white">
                Bob<span className="text-blue-400">Store</span>
              </span>
            </div>
            <div className="flex gap-4">
              {isSignedIn ? (
                <>
                  <span className="text-white/80 flex items-center">
                    Halo, {user?.firstName || 'User'}
                  </span>
                  <button
                    onClick={handleDashboard}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                  >
                    Dashboard
                  </button>
                </>
              ) : (
                <>
                  <Link
                    href="/sign-in"
                    className="text-white hover:text-blue-400 transition-colors font-semibold px-4 py-2"
                  >
                    Masuk
                  </Link>
                  <Link
                    href="/sign-up"
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                  >
                    Daftar
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden py-20 lg:py-32">
        <div className="absolute inset-0 bg-linear-to-r from-blue-600/20 to-purple-600/20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
              Revolusi Belanja Online
              <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-blue-400 to-cyan-300">
                Modern & Terpercaya
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl mx-auto">
              Platform e-commerce dengan sistem kasir terintegrasi yang dirancang untuk memberikan pengalaman belanja terbaik
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <button
                onClick={handleShopNow}
                className="bg-linear-to-r from-blue-600 to-cyan-600 text-white px-10 py-4 rounded-full hover:from-blue-700 hover:to-cyan-700 transition-all transform hover:scale-105 font-bold text-lg shadow-2xl"
              >
                🛒 Belanja Sekarang
              </button>
              <a
                href="#products"
                className="bg-white/10 backdrop-blur-md text-white px-10 py-4 rounded-full hover:bg-white/20 transition-all border border-white/30 font-bold text-lg"
              >
                📦 Lihat Katalog
              </a>
            </div>
          </div>
        </div>

        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </section>

      <section className="py-20 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Mengapa Memilih BobStore?
            </h2>
            <p className="text-gray-300 text-lg">
              Fitur-fitur premium yang membuat belanja Anda lebih mudah
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all transform hover:scale-105">
              <div className="text-5xl mb-6">💎</div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Kualitas Premium
              </h3>
              <p className="text-gray-300">
                Produk berkualitas tinggi dengan harga terbaik, dijamin original dan bergaransi
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all transform hover:scale-105">
              <div className="text-5xl mb-6">🚀</div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Pengiriman Cepat
              </h3>
              <p className="text-gray-300">
                Proses dan pengiriman kilat, barang sampai dengan aman dan tepat waktu
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all transform hover:scale-105">
              <div className="text-5xl mb-6">🔒</div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Transaksi Aman
              </h3>
              <p className="text-gray-300">
                Sistem pembayaran terenkripsi dan terpercaya untuk keamanan Anda
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all transform hover:scale-105">
              <div className="text-5xl mb-6">💰</div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Harga Terjangkau
              </h3>
              <p className="text-gray-300">
                Dapatkan harga terbaik dengan berbagai promo menarik setiap hari
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all transform hover:scale-105">
              <div className="text-5xl mb-6">📱</div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Responsive Design
              </h3>
              <p className="text-gray-300">
                Belanja kapan saja, di mana saja melalui perangkat apapun
              </p>
            </div>
            
            <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all transform hover:scale-105">
              <div className="text-5xl mb-6">🎯</div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Stok Real-time
              </h3>
              <p className="text-gray-300">
                Informasi stok yang akurat dan update secara real-time
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Katalog Produk Kami
            </h2>
            <p className="text-gray-300 text-lg">
              Jelajahi berbagai produk berkualitas yang tersedia
            </p>
          </div>

          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="text-white text-xl">Memuat produk...</div>
            </div>
          ) : products.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">📦</div>
              <h3 className="text-2xl font-bold text-white mb-2">Belum Ada Produk</h3>
              <p className="text-gray-300">Produk akan segera ditambahkan oleh admin</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <div
                  key={product.id}
                  className="bg-white/10 backdrop-blur-md rounded-xl overflow-hidden border border-white/20 hover:bg-white/15 transition-all transform hover:scale-105 hover:shadow-2xl"
                >
                  <div className="relative h-48 bg-linear-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center">
                    {product.imageUrl ? (
                      <Image
                        src={product.imageUrl}
                        alt={product.nama}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="text-6xl">📦</div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-bold text-white mb-2 line-clamp-1">
                      {product.nama}
                    </h3>
                    {product.deskripsi && (
                      <p className="text-gray-300 text-sm mb-3 line-clamp-2">
                        {product.deskripsi}
                      </p>
                    )}
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-2xl font-bold text-blue-400">
                        Rp {product.harga.toLocaleString('id-ID')}
                      </span>
                      <span className="text-gray-400 text-sm">
                        /{product.satuan}
                      </span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className={`text-sm ${product.stok > 0 ? 'text-green-400' : 'text-red-400'}`}>
                        Stok: {product.stok}
                      </span>
                      <button
                        onClick={handleShopNow}
                        disabled={product.stok === 0}
                        className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                          product.stok > 0
                            ? 'bg-blue-600 text-white hover:bg-blue-700'
                            : 'bg-gray-600 text-gray-400 cursor-not-allowed'
                        }`}
                      >
                        {product.stok > 0 ? 'Beli' : 'Habis'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="py-20 bg-linear-to-r from-blue-600/20 to-purple-600/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Siap Untuk Berbelanja?
          </h2>
          <p className="text-xl text-gray-300 mb-10">
            Daftar sekarang dan dapatkan pengalaman belanja terbaik
          </p>
          <button
            onClick={handleShopNow}
            className="bg-linear-to-r from-blue-600 to-cyan-600 text-white px-12 py-4 rounded-full hover:from-blue-700 hover:to-cyan-700 transition-all transform hover:scale-105 font-bold text-lg shadow-2xl"
          >
            Mulai Belanja Sekarang →
          </button>
        </div>
      </section>

      <footer className="bg-black/30 backdrop-blur-md border-t border-white/10 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-gray-400">
            <p className="mb-2">© 2025 BobStore. All rights reserved.</p>
            <p className="text-sm">Sistem Kasir & E-commerce Modern</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
