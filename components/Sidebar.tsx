'use client'

import { useUser } from '@clerk/nextjs'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { UserButton } from '@clerk/nextjs'
import {
  LayoutDashboard,
  Package,
  Users,
  ShoppingCart,
  FileText,
  Store,
  History,
} from 'lucide-react'
import { useEffect, useState } from 'react'

interface NavItem {
  name: string
  href: string
  icon: any
  roles: string[]
}

const navigation: NavItem[] = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['ADMIN', 'KASIR'] },
  { name: 'Produk', href: '/dashboard/products', icon: Package, roles: ['ADMIN'] },
  { name: 'Pengguna', href: '/dashboard/users', icon: Users, roles: ['ADMIN'] },
  { name: 'Kasir', href: '/dashboard/kasir', icon: ShoppingCart, roles: ['ADMIN', 'KASIR'] },
  { name: 'Laporan', href: '/dashboard/reports', icon: FileText, roles: ['ADMIN', 'KASIR'] },
  { name: 'Toko', href: '/shop', icon: Store, roles: ['PEMBELI'] },
  { name: 'Riwayat', href: '/shop/history', icon: History, roles: ['PEMBELI'] },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { user } = useUser()
  const [userRole, setUserRole] = useState<string | null>(null)

  useEffect(() => {
    const fetchUserRole = async () => {
      try {
        const response = await fetch('/api/users/me')
        if (response.ok) {
          const data = await response.json()
          setUserRole(data.role)
        }
      } catch (error) {
        console.error('Error fetching user role:', error)
      }
    }

    if (user) {
      fetchUserRole()
    }
  }, [user])

  const filteredNav = navigation.filter((item) =>
    userRole ? item.roles.includes(userRole) : false
  )

  return (
    <div className="flex h-screen w-64 flex-col bg-gray-900 text-white">
      <div className="flex h-16 items-center justify-center border-b border-gray-800">
        <h1 className="text-2xl font-bold">BobStore</h1>
      </div>

      <nav className="flex-1 space-y-1 px-2 py-4">
        {filteredNav.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || pathname.startsWith(item.href + '/')
          
          return (
            <Link
              key={item.name}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-gray-800 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon className="h-5 w-5" />
              {item.name}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-gray-800 p-4">
        <div className="flex items-center gap-3">
          <UserButton afterSignOutUrl="/" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{user?.firstName || 'User'}</p>
            <p className="text-xs text-gray-400 truncate capitalize">
              {userRole?.toLowerCase() || 'Loading...'}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
