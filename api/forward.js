import { Queue } from '@vercel/queue';

const queue = new Queue();

export default queue.handleNodeCallback(async ({ name, email, message }) => {
  const response = await fetch('https://formsubmit.co/ajax/anestpetollari44@gmail.com', {
    method: 'POST',
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      Origin: 'https://anestpetollari.vercel.app',
      Referer: 'https://anestpetollari.vercel.app/contact',
    },
    body: JSON.stringify({
      name, email, message, _template: 'table',
      _subject: `[Portfolio] New inquiry from ${name}`,
    }),
    signal: AbortSignal.timeout(90000),
  });
  if (!response.ok || String((await response.json()).success) !== 'true') {
    throw new Error(`Email unconfirmed (HTTP ${response.status})`);
  }
}, {
  visibilityTimeoutSeconds: 120,
  retry(error, { deliveryCount }) {
    console.error('Forwarding failed', deliveryCount, error.name, error.message.startsWith('Email unconfirmed') ? error.message : 'Request failed');
    return { afterSeconds: Math.min(21600, 120 * 4 ** (deliveryCount - 1)) };
  },
});
