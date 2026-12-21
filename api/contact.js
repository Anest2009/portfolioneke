import { send } from '@vercel/queue';
import { createHash } from 'node:crypto';

export default async function contact(req, res) {
  if (req.method !== 'POST') return res.status(405).end();
  if (!req.headers['content-type']?.startsWith('application/json')) return res.status(415).end();
  const { name, email, message, _honey } = req.body || {};
  if (_honey || ![name, email, message].every(value => typeof value === 'string' && value.trim())
    || name.length > 120 || email.length > 254 || message.length > 4000
    || /[\r\n]/.test(name) || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    return res.status(400).end();
  }
  const inquiry = { name: name.trim(), email: email.trim(), message: message.trim() };
  const idempotencyKey = createHash('sha256').update(JSON.stringify(inquiry)).digest('hex');
  try {
    await send('portfolio-inquiries', inquiry, { idempotencyKey, retentionSeconds: 86400 });
    return res.status(202).json({ accepted: true });
  } catch (error) {
    console.error('Queue publish failed', error.name);
    return res.status(503).end();
  }
}
