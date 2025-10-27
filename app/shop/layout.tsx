'use client'

import { UserButton } from '@clerk/nextjs'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Store, History } from 'lucide-react'

export default function ShopLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-8">
              <h1 className="text-2xl font-bold text-blue-600">BobStore</h1>
              <div className="flex gap-4">
                <Link
                  href="/shop"
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                    pathname === '/shop'
                      ? 'bg-blue-100 text-blue-600 font-medium'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <Store className="h-5 w-5" />
                  Toko
                </Link>
                <Link
                  href="/shop/history"
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition ${
                    pathname === '/shop/history'
                      ? 'bg-blue-100 text-blue-600 font-medium'
                      : 'text-gray-600 hover:bg-gray-100'
                  }`}
                >
                  <History className="h-5 w-5" />
                  Riwayat
                </Link>
              </div>
            </div>
            <UserButton afterSignOutUrl="/" />
          </div>
        </div>
      </nav>
      <main>{children}</main>
    </div>
  )
}
