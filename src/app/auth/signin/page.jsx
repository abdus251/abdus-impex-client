import SigninForm from './SigninForm'

export default async function SigninPage({ searchParams }) {
  const params = await searchParams
  const redirectTo = params?.redirectTo || '/'

  return <SigninForm redirectTo={redirectTo} />
}
