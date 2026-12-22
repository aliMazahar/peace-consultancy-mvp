import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { fullName, email, phone, domain, message, preferredContact } = req.body || {};

  if (!fullName || !email || !phone || !domain || !message) {
    return res.status(400).json({ error: 'Missing required fields.' });
  }

  const lead = {
    id: `PC-${Date.now()}`,
    fullName: String(fullName).trim(),
    email: String(email).trim(),
    phone: String(phone).trim(),
    domain: String(domain).trim(),
    message: String(message).trim(),
    preferredContact: preferredContact || 'email',
    receivedAt: new Date().toISOString(),
  };

  console.log('New Peace Consultancy inquiry:', JSON.stringify(lead));

  return res.status(201).json({
    ok: true,
    referenceId: lead.id,
    message: 'Inquiry logged successfully.',
  });
}
