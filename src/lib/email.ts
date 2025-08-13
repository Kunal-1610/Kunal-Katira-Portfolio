import emailjs from '@emailjs/browser'
import { EMAILJS_PUBLIC_KEY, EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID } from '@/config/email'

export type ContactPayload = {
  name: string
  email: string
  message: string
}

export async function sendContactEmail(payload: ContactPayload) {
  if (!EMAILJS_PUBLIC_KEY || !EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID) {
    throw new Error('EmailJS is not configured')
  }
  const params = {
    from_name: payload.name,
    reply_to: payload.email,
    message: payload.message,
  }
  return emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, params, EMAILJS_PUBLIC_KEY)
}


