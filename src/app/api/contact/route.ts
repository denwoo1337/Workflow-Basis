import { NextRequest, NextResponse } from 'next/server'
import { siteConfig } from '@/lib/config'

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { name, email, message } = body

  if (!name || !email || !message) {
    return NextResponse.json({ error: 'Fehlende Pflichtfelder' }, { status: 400 })
  }

  if (siteConfig.contact.provider === 'resend') {
    const { Resend } = await import('resend')
    const resend = new Resend(process.env.RESEND_API_KEY)
    await resend.emails.send({
      from: 'Kontaktformular <noreply@resend.dev>',
      to: siteConfig.contact.recipientEmail,
      subject: `Neue Anfrage von ${name}`,
      html: `<p><strong>Name:</strong> ${name}</p><p><strong>E-Mail:</strong> ${email}</p><p><strong>Nachricht:</strong> ${message}</p>`,
    })
  }

  return NextResponse.json({ success: true })
}
