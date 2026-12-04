// import StatCard from './StatCard'

// export default function StatsGrid({ title = 'Overview', stats = [] }) {
//   return (
//     <section className='w-full'>
//       <div className='mb-5'>
//         <h2 className='text-xl font-bold text-gray-900'>{title}</h2>

//         <p className='mt-1 text-sm text-gray-500'>
//           Here is a summary of your account activity.
//         </p>
//       </div>

//       <div className='grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4'>
//         {stats.map((stat) => (
//           <StatCard
//             key={stat.id}
//             title={stat.title}
//             value={stat.value}
//             description={stat.description}
//             icon={stat.icon}
//             color={stat.color}
//           />
//         ))}
//       </div>
//     </section>
//   )
// }
