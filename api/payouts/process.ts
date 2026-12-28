export default async function handler(
  req: {
    method?: string;
    body?: {
      amountUsd?: number | string;
      network?: string;
      walletAddress?: string;
      source?: string;
    };
  },
  res: {
    status: (code: number) => { json: (data: unknown) => void };
    json: (data: unknown) => void;
  },
) {
  if (req.method && req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method Not Allowed' });
    return;
  }

  const { amountUsd, network, walletAddress, source } = req.body || {};
  const amt = Number(amountUsd);
  if (!Number.isFinite(amt) || amt < 0.25 || amt > 10000) {
    res.status(400).json({ ok: false, error: 'Invalid payout amount ($0.25 - $10,000.00)' });
    return;
  }
  if (!network || !walletAddress) {
    res.status(400).json({ ok: false, error: 'Network and destination address/handle are required' });
    return;
  }

  try {
    const requestRef = `req_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
    const cleanDest = String(walletAddress).trim();
    const destinationMasked = cleanDest.includes('@')
      ? `${cleanDest.slice(0, 2)}***@${(cleanDest.split('@')[1] || '').slice(0, 2)}***`
      : cleanDest.length > 8
        ? `${cleanDest.slice(0, 4)}...${cleanDest.slice(-4)}`
        : '****';

    res.json({
      ok: true,
      status: 'Queued',
      txHash: '',
      requestRef,
      network,
      amountUsd: amt,
      destinationMasked,
      source: source || 'Explorer Rewards',
      timestamp: new Date().toISOString(),
      message: `Payout request for $${amt.toFixed(2)} USD via ${network} (${requestRef}) to ${destinationMasked} has been queued for manual review.`,
    });
  } catch (err) {
    res.status(500).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Unable to submit payout request',
    });
  }
}
