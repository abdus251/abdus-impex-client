import React from 'react'
import SigninPage from './SigninForm'

export default async function SigninPage({ searchParams }) {
  const params = await searchParams
  const redirectTo = params?.redirectTo || '/'

  return <SigninPage redirectTo={redirectTo} />
}
