// Custom types untuk aplikasi BobStore

export enum Role {
  ADMIN = 'ADMIN',
  KASIR = 'KASIR',
  PEMBELI = 'PEMBELI',
}

export enum TransactionStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
}

export type UserRole = 'ADMIN' | 'KASIR' | 'PEMBELI'
export type TxStatus = 'PENDING' | 'COMPLETED' | 'CANCELLED'
