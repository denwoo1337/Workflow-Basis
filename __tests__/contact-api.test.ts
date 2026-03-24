/**
 * @jest-environment node
 */
import { NextRequest } from 'next/server'

// jest.mock muss auf Top-Level stehen, NICHT innerhalb von it()
jest.mock('resend', () => ({
  Resend: jest.fn().mockImplementation(() => ({
    emails: {
      send: jest.fn().mockResolvedValue({ id: 'test-id', error: null }),
    },
  })),
}))

// Nach dem Mock importieren
import { POST } from '@/app/api/contact/route'

describe('POST /api/contact', () => {
  it('returns 400 when required fields missing', async () => {
    const req = new NextRequest('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify({ name: '' }),
      headers: { 'Content-Type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(400)
  })

  it('returns 200 with valid data (Resend mocked)', async () => {
    const req = new NextRequest('http://localhost/api/contact', {
      method: 'POST',
      body: JSON.stringify({ name: 'Max', email: 'max@test.de', message: 'Test Nachricht' }),
      headers: { 'Content-Type': 'application/json' },
    })
    const res = await POST(req)
    expect(res.status).toBe(200)
  })
})
