import { auth, currentUser } from '@clerk/nextjs/server'
import { prisma } from './prisma'

export async function getCurrentUser() {
  const { userId } = await auth()
  if (!userId) return null

  const clerkUser = await currentUser()
  if (!clerkUser) return null

  // Cek apakah user sudah ada di database
  let user = await prisma.user.findUnique({
    where: { clerkId: userId },
  })

  // Jika belum ada, buat user baru
  if (!user) {
    user = await prisma.user.create({
      data: {
        clerkId: userId,
        email: clerkUser.emailAddresses[0]?.emailAddress || '',
        nama: `${clerkUser.firstName || ''} ${clerkUser.lastName || ''}`.trim() || 'User',
        role: 'PEMBELI', // Default role
      },
    })
  }

  return user
}

export async function requireRole(allowedRoles: string[]) {
  const user = await getCurrentUser()
  if (!user || !allowedRoles.includes(user.role)) {
    throw new Error('Unauthorized')
  }
  return user
}
