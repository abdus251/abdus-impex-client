'use client'

import { useEffect, useState } from 'react'
import { Box, ShoppingCart, ChartColumn } from '@gravity-ui/icons'

import StatsGrid from '@/components/dashboard/StatsGrid'

const statsConfig = [
  {
    id: 1,
    title: 'Total Orders',
    key: 'totalOrders',
    description: 'All your placed orders',
    icon: ShoppingCart,
    color: 'blue',
  },
  {
    id: 2,
    title: 'Pending Orders',
    key: 'pendingOrders',
    description: 'Orders awaiting confirmation',
    icon: Box,
    color: 'orange',
  },
  {
    id: 3,
    title: 'Completed Orders',
    key: 'completedOrders',
    description: 'Successfully delivered orders',
    icon: ChartColumn,
    color: 'green',
  },
  {
    id: 4,
    title: 'Total Spending',
    key: 'totalSpending',
    description: 'Total completed order value',
    icon: ChartColumn,
    color: 'purple',
  },
]

export default function ImporterDashboardStats() {
  const [stats, setStats] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadStats() {
      try {
        const baseUrl =
          process.env.NEXT_PUBLIC_API_URL ||
          '${process.env.NEXT_PUBLIC_API_URL}'

        const response = await fetch(
          `${baseUrl}/api/dashboard/importer/stats`,
          { cache: 'no-store' },
        )

        if (!response.ok) {
          throw new Error('Failed to load importer statistics')
        }

        const data = await response.json()

        const dynamicStats = statsConfig.map((item) => ({
          ...item,
          value:
            item.key === 'totalSpending'
              ? `$${Number(data[item.key] || 0).toLocaleString()}`
              : Number(data[item.key] || 0).toLocaleString(),
        }))

        setStats(dynamicStats)
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    loadStats()
  }, [])

  if (loading) {
    return <p className='p-4 text-sm text-gray-500'>Loading statistics...</p>
  }

  if (error) {
    return <p className='p-4 text-sm text-red-600'>{error}</p>
  }

  return <StatsGrid title='Importer Overview' stats={stats} />
}
