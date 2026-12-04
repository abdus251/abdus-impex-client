'use client'
import { Box, ShoppingCart, Person, ChartColumn } from '@gravity-ui/icons'
import StatsGrid from '@/components/dashboard/StatsGrid'
// import DataTable from '@/components/dashboard/DataTable'

import Link from 'next/link'

// Exporter dashboard
export const exporterStats = [
  {
    id: 1,
    title: 'Total Products',
    value: '128',
    description: 'Products in your catalogue',
    icon: Box,
    color: 'blue',
  },
  {
    id: 2,
    title: 'Pending Orders',
    value: '24',
    description: 'Orders awaiting processing',
    icon: ShoppingCart,
    color: 'orange',
  },
  {
    id: 3,
    title: 'Completed Orders',
    value: '86',
    description: 'Successfully completed orders',
    icon: ChartColumn,
    color: 'green',
  },
  {
    id: 4,
    title: 'Total Revenue',
    value: '$24,500',
    description: 'Revenue from completed orders',
    icon: ChartColumn,
    color: 'purple',
  },
]

// exporter table
// Demonstration data — replace with MongoDB records later.
export const orders = [
  {
    id: 'ORD-1001',
    buyer: 'Global Foods Ltd.',
    product: 'Raw Peanuts',
    quantity: '2,000 kg',
    amount: '$4,500',
    date: '15 Nov 2026',
    status: 'Pending',
  },
  {
    id: 'ORD-1002',
    buyer: 'ABC Trading Co.',
    product: 'Cotton Fabric',
    quantity: '5,000 meters',
    amount: '$8,200',
    date: '14 Nov 2026',
    status: 'Processing',
  },
  {
    id: 'ORD-1003',
    buyer: 'Eastern Imports',
    product: 'Garments Jute',
    quantity: '1,500 kg',
    amount: '$3,600',
    date: '12 Nov 2026',
    status: 'Completed',
  },
  {
    id: 'ORD-1004',
    buyer: 'Euro Agro GmbH',
    product: 'Sesame Seeds',
    quantity: '3,000 kg',
    amount: '$6,750',
    date: '10 Nov 2026',
    status: 'Shipped',
  },
  {
    id: 'ORD-1005',
    buyer: 'Pacific Wholesale',
    product: 'Raw Peanuts',
    quantity: '1,000 kg',
    amount: '$2,250',
    date: '08 Nov 2026',
    status: 'Cancelled',
  },
]

const statusStyles = {
  Pending: 'bg-orange-100 text-orange-700',
  Processing: 'bg-blue-100 text-blue-700',
  Completed: 'bg-green-100 text-green-700',
  Shipped: 'bg-purple-100 text-purple-700',
  Cancelled: 'bg-red-100 text-red-700',
}

const orderColumns = [
  {
    key: 'id',
    label: 'Order ID',
    isRowHeader: true,
  },
  {
    key: 'buyer',
    label: 'Buyer',
  },
  {
    key: 'product',
    label: 'Product',
  },
  {
    key: 'quantity',
    label: 'Quantity',
  },
  {
    key: 'amount',
    label: 'Order Value',
  },
  {
    key: 'date',
    label: 'Order Date',
  },
  {
    key: 'status',
    label: 'Status',
    render: (value) => (
      <span
        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
          statusStyles[value] || 'bg-gray-100 text-gray-700'
        }`}
      >
        {value}
      </span>
    ),
  },
]

export default function ExporterDashboard() {
  return (
    <div className='space-y-8 p-4 sm:p-6'>
      {/* Statistics Cards */}
      <StatsGrid title='Exporter Overview' stats={exporterStats} />

      {/* Recent Orders Table */}
      {/* <DataTable
        title='Recent Orders'
        description='Monitor your latest buyer orders and their status.'
        columns={orderColumns}
        rows={orders}
        searchKeys={['id', 'buyer', 'product', 'status']}
        searchPlaceholder='Search orders...'
        pageSize={5}
        emptyMessage='No orders found.'
        actions={
          <Link
            href='/exporter/orders'
            className='inline-flex items-center justify-center rounded-lg bg-blue-800 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-900'
          >
            View All Orders
          </Link>
        }
      /> */}
    </div>
  )
}

// Importer dashboard
export const importerStats = [
  {
    id: 1,
    title: 'Total Orders',
    value: '42',
    description: 'All your placed orders',
    icon: ShoppingCart,
    color: 'blue',
  },
  {
    id: 2,
    title: 'Pending Orders',
    value: '8',
    description: 'Orders awaiting confirmation',
    icon: Box,
    color: 'orange',
  },
  {
    id: 3,
    title: 'Completed Orders',
    value: '29',
    description: 'Successfully delivered orders',
    icon: ChartColumn,
    color: 'green',
  },
  {
    id: 4,
    title: 'Total Spending',
    value: '$18,750',
    description: 'Total completed order value',
    icon: ChartColumn,
    color: 'purple',
  },
]

// Admin dashboard
export const adminStats = [
  {
    id: 1,
    title: 'Total Users',
    value: '256',
    description: 'Registered platform users',
    icon: Person,
    color: 'blue',
  },
  {
    id: 2,
    title: 'Total Products',
    value: '184',
    description: 'All listed products',
    icon: Box,
    color: 'orange',
  },
  {
    id: 3,
    title: 'Total Orders',
    value: '1,245',
    description: 'All platform orders',
    icon: ShoppingCart,
    color: 'green',
  },
  {
    id: 4,
    title: 'Total Revenue',
    value: '$125,600',
    description: 'Completed order revenue',
    icon: ChartColumn,
    color: 'purple',
  },
]
