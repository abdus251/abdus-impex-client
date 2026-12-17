const baseUrl =
  process.env.NEXT_PUBLIC_API_URL || '${process.env.NEXT_PUBLIC_API_URL}'

export const getCompanyProducts = async (companyId, status = 'available') => {
  const params = new URLSearchParams()
  if (companyId) params.set('company', companyId)
  if (status) params.set('status', status)

  const url = `${baseUrl}/api/products?${params.toString()}`

  const res = await fetch(url, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
    cache: 'no-store',
  })

  if (!res.ok) {
    throw new Error(`Failed to fetch products: ${res.status}`)
  }

  return res.json()
}
