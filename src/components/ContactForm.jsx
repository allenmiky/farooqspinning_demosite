import { useState } from 'react'
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react'
import { products } from '../data/products'

const initialValues = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  product: '',
  message: '',
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const fieldClass =
  'w-full border border-line bg-white px-4 py-3 text-[0.9rem] text-ink outline-none transition-colors duration-200 placeholder:text-ink-300 focus:border-accent'

export default function ContactForm({ initialProduct = '' }) {
  const [values, setValues] = useState({ ...initialValues, product: initialProduct })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success

  const handleChange = (event) => {
    const { name, value } = event.target
    setValues((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const validate = () => {
    const next = {}
    if (!values.name.trim()) next.name = 'Please enter your name.'
    if (!values.email.trim()) next.email = 'Please enter your email address.'
    else if (!emailPattern.test(values.email.trim()))
      next.email = 'Please enter a valid email address.'
    if (values.phone.trim() && !/^[+\d][\d\s()-]{6,}$/.test(values.phone.trim()))
      next.phone = 'Please enter a valid phone number.'
    if (!values.subject.trim()) next.subject = 'Please add a subject.'
    if (values.message.trim().length < 10)
      next.message = 'Please tell us a little more (at least 10 characters).'
    return next
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validate()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0]
      document.getElementById(firstKey)?.focus()
      return
    }

    setStatus('sending')
    // Demo only — no request is sent. Replace with a real endpoint later.
    setTimeout(() => {
      setStatus('success')
      setValues({ ...initialValues, product: initialProduct })
    }, 900)
  }

  if (status === 'success') {
    return (
      <div className="flex h-full flex-col items-start justify-center border border-line bg-white p-8 sm:p-10">
        <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-accent-100 text-accent">
          <CheckCircle2 size={28} strokeWidth={1.8} />
        </span>
        <h3 className="mt-6 font-display text-xl font-bold tracking-[-0.01em] text-ink">
          Thank you — your enquiry has been received.
        </h3>
        <p className="mt-3 max-w-md text-[0.9rem] leading-[1.8] text-ink-500">
          Our team usually replies within 24 hours. In this demonstration build the
          form is not connected to a mail server, so no message has actually been
          sent — it is ready to be wired to a backend or WordPress form handler.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="mt-7 inline-flex items-center gap-2 border border-line px-5 py-3 font-display text-[0.8125rem] font-bold text-ink transition-colors duration-300 hover:border-accent hover:text-accent"
        >
          Send another enquiry
        </button>
      </div>
    )
  }

  const errorClass = (key) =>
    errors[key] ? 'border-red-400 focus:border-red-500' : ''

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="border border-line bg-white p-6 sm:p-8"
    >
      <h3 className="font-display text-lg font-bold tracking-[-0.01em] text-ink">
        Send us a message
      </h3>
      <p className="mt-2 text-[0.875rem] leading-relaxed text-ink-500">
        Fields marked with an asterisk are required. We reply within 24 hours.
      </p>

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="name"
            className="mb-2 block font-display text-[0.8125rem] font-semibold text-ink"
          >
            Name <span className="text-accent">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            value={values.name}
            onChange={handleChange}
            placeholder="Your full name"
            className={`${fieldClass} ${errorClass('name')}`}
          />
          {errors.name && (
            <p className="mt-1.5 flex items-center gap-1.5 text-[0.75rem] text-red-600">
              <AlertCircle size={12} strokeWidth={2} /> {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block font-display text-[0.8125rem] font-semibold text-ink"
          >
            Email <span className="text-accent">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={handleChange}
            placeholder="you@company.com"
            className={`${fieldClass} ${errorClass('email')}`}
          />
          {errors.email && (
            <p className="mt-1.5 flex items-center gap-1.5 text-[0.75rem] text-red-600">
              <AlertCircle size={12} strokeWidth={2} /> {errors.email}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-2 block font-display text-[0.8125rem] font-semibold text-ink"
          >
            Phone
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            value={values.phone}
            onChange={handleChange}
            placeholder="+92 3xx xxxxxxx"
            className={`${fieldClass} ${errorClass('phone')}`}
          />
          {errors.phone && (
            <p className="mt-1.5 flex items-center gap-1.5 text-[0.75rem] text-red-600">
              <AlertCircle size={12} strokeWidth={2} /> {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="product"
            className="mb-2 block font-display text-[0.8125rem] font-semibold text-ink"
          >
            Product interest
          </label>
          <select
            id="product"
            name="product"
            value={values.product}
            onChange={handleChange}
            className={`${fieldClass} ${values.product ? 'text-ink' : 'text-ink-300'}`}
          >
            <option value="">Select a product</option>
            {products.map((product) => (
              <option key={product.slug} value={product.name}>
                {product.name}
              </option>
            ))}
            <option value="Other">Other / mixed order</option>
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="subject"
            className="mb-2 block font-display text-[0.8125rem] font-semibold text-ink"
          >
            Subject <span className="text-accent">*</span>
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            value={values.subject}
            onChange={handleChange}
            placeholder="e.g. Custom sports socks for a school team"
            className={`${fieldClass} ${errorClass('subject')}`}
          />
          {errors.subject && (
            <p className="mt-1.5 flex items-center gap-1.5 text-[0.75rem] text-red-600">
              <AlertCircle size={12} strokeWidth={2} /> {errors.subject}
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="message"
            className="mb-2 block font-display text-[0.8125rem] font-semibold text-ink"
          >
            Message <span className="text-accent">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            value={values.message}
            onChange={handleChange}
            placeholder="Share sizes, colours, quantities and delivery expectations so we can respond with an accurate proposal."
            className={`${fieldClass} resize-y ${errorClass('message')}`}
          />
          {errors.message && (
            <p className="mt-1.5 flex items-center gap-1.5 text-[0.75rem] text-red-600">
              <AlertCircle size={12} strokeWidth={2} /> {errors.message}
            </p>
          )}
        </div>
      </div>

      <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="group inline-flex items-center justify-center gap-2.5 bg-accent px-7 py-3.5 font-display text-[0.875rem] font-bold text-white transition-colors duration-300 hover:bg-accent-600 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {status === 'sending' ? (
            <>
              <Loader2 size={17} strokeWidth={2} className="animate-spin" />
              Sending
            </>
          ) : (
            <>
              <Send
                size={16}
                strokeWidth={2}
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
              Send Enquiry
            </>
          )}
        </button>

        <p className="text-[0.75rem] leading-relaxed text-ink-300">
          Demo form — submissions are not sent. Ready for WordPress or backend
          integration.
        </p>
      </div>
    </form>
  )
}
