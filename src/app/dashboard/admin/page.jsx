// import StatsGrid from '@/components/dashboard/StatsGrid'
// import { adminStats } from '@/data/dashboardStats'

// export default function AdminDashboard() {
//   return (
//     <div className='space-y-8 p-6'>
//       <StatsGrid title='Admin Overview' stats={adminStats} />
//     </div>
//   )
// }

import StatsGrid from '@/components/dashboard/StatsGrid'
import { adminStats } from '@/data/dashboardStats'

export default function AdminDashboard() {
  console.log('adminStats:', adminStats)
  console.log('Is adminStats an array?', Array.isArray(adminStats))

  return (
    <div className='space-y-8 p-6'>
      <StatsGrid title='Admin Overview' stats={adminStats} />
    </div>
  )
}
