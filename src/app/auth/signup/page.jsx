import SignupForm from './SignupForm'

export default async function SignUpPage({ searchParams }) {
  const params = await searchParams
  const redirectTo = params?.redirectTo || '/'

  return <SignupForm redirectTo={redirectTo} />
}
