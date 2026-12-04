import StatsGrid from '@/components/dashboard/StatsGrid'
import { importerStats } from '@/data/dashboardStats'

export default function ImporterDashboard() {
  return (
    <div className='space-y-8 p-6'>
      <StatsGrid title='Importer Overview' stats={importerStats} />
    </div>
  )
}
