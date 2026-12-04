export default function StatCard({
  title,
  value,
  description,
  icon: Icon,
  color = 'blue',
}) {
  const colorStyles = {
    blue: {
      icon: 'bg-blue-100 text-blue-700',
      accent: 'border-l-blue-600',
    },
    green: {
      icon: 'bg-green-100 text-green-700',
      accent: 'border-l-green-600',
    },
    orange: {
      icon: 'bg-orange-100 text-orange-700',
      accent: 'border-l-orange-600',
    },
    purple: {
      icon: 'bg-purple-100 text-purple-700',
      accent: 'border-l-purple-600',
    },
    red: {
      icon: 'bg-red-100 text-red-700',
      accent: 'border-l-red-600',
    },
  }

  const styles = colorStyles[color] || colorStyles.blue

  return (
    <div
      className={`rounded-xl border border-gray-200 border-l-4 ${styles.accent} bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md`}
    >
      <div className='flex items-start justify-between gap-3'>
        <div className='min-w-0'>
          <p className='text-sm font-medium text-gray-500'>{title}</p>

          <h3 className='mt-2 text-2xl font-bold tracking-tight text-gray-900'>
            {value}
          </h3>
        </div>

        {Icon && (
          <div
            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl ${styles.icon}`}
          >
            <Icon className='h-6 w-6' />
          </div>
        )}
      </div>

      {description && (
        <p className='mt-4 text-xs text-gray-500'>{description}</p>
      )}
    </div>
  )
}
