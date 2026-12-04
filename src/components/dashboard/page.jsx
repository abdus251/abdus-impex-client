import StatsGrid from '@/components/dashboard/StatsGrid'
import { exporterStats } from '@/data/dashboardStats'

export default function ExporterDashboard() {
  return (
    <div className='space-y-8 p-6'>
      <StatsGrid title='Exporter Overview' stats={exporterStats} />
    </div>
  )
}
