'use client'

import { useEffect, useState } from 'react'
import StatsGrid from './StatsGrid'

export default function DashboardStats() {
  const [stats, setStats] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const baseUrl =
    process.env.NEXT_PUBLIC_API_URL || '${process.env.NEXT_PUBLIC_API_URL}'

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch(`${baseUrl}/api/dashboard/stats`, {
          cache: 'no-store',
        })

        if (!response.ok) {
          throw new Error('Failed to load dashboard statistics')
        }

        const data = await response.json()
        setStats(Array.isArray(data) ? data : [])
      } catch (err) {
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchStats()
  }, [baseUrl])

  if (loading) {
    return (
      <div className='rounded-xl bg-white p-6 text-gray-500'>
        Loading dashboard statistics...
      </div>
    )
  }

  if (error) {
    return <div className='rounded-xl bg-red-50 p-4 text-red-600'>{error}</div>
  }

  return <StatsGrid title='Business Overview' stats={stats} />
}
