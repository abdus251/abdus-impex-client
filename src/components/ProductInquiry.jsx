'use client'

import { useState } from 'react'

const BUSINESS_EMAIL = 'YOUR_BUSINESS_EMAIL'

export default function ProductInquiry({ productName }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    quantity: '',
    destination: '',
    message: '',
  })

  function handleChange(event) {
    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const subject = `RFQ - ${productName}`

    const body = `
Product: ${productName}

Buyer Name: ${form.name}
Email: ${form.email}
Company: ${form.company}
Required Quantity: ${form.quantity}
Destination Country: ${form.destination}

Additional Requirements:
${form.message}
    `

    const mailtoUrl =
      `mailto:${BUSINESS_EMAIL}` +
      `?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`

    window.location.href = mailtoUrl
  }

  return (
    <form className='rfq-form' onSubmit={handleSubmit}>
      <div className='rfq-form-grid'>
        <label>
          Full Name *
          <input
            name='name'
            value={form.name}
            onChange={handleChange}
            required
            placeholder='Your full name'
          />
        </label>

        <label>
          Business Email *
          <input
            type='email'
            name='email'
            value={form.email}
            onChange={handleChange}
            required
            placeholder='name@company.com'
          />
        </label>

        <label>
          Company Name
          <input
            name='company'
            value={form.company}
            onChange={handleChange}
            placeholder='Your company'
          />
        </label>

        <label>
          Required Quantity *
          <input
            name='quantity'
            value={form.quantity}
            onChange={handleChange}
            required
            placeholder='e.g. 5 MT'
          />
        </label>

        <label>
          Destination Country *
          <input
            name='destination'
            value={form.destination}
            onChange={handleChange}
            required
            placeholder='e.g. UAE'
          />
        </label>
      </div>

      <label>
        Product Specifications / Message
        <textarea
          name='message'
          value={form.message}
          onChange={handleChange}
          rows={5}
          placeholder='Grade, packaging, delivery terms, or other requirements...'
        />
      </label>

      <button type='submit' className='rfq-submit'>
        Send Request for Quotation
      </button>

      <p className='rfq-note'>
        Your email application will open with your inquiry prepared. Please
        review and send the email to complete your request.
      </p>
    </form>
  )
}
