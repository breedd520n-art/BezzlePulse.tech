export const FOUNDER_PAYPAL_EMAIL = 'bottletorch@yahoo.com';

export function buildPayPalCheckoutUrl(params: {
  itemName: string;
  amountUsd: number;
  businessEmail?: string;
  customRef?: string;
}): string {
  const email = (params.businessEmail || FOUNDER_PAYPAL_EMAIL).trim();
  const safeAmount = Math.max(0.5, Number(params.amountUsd) || 1).toFixed(2);
  const query = new URLSearchParams({
    cmd: '_xclick',
    business: email,
    item_name: params.itemName.slice(0, 120),
    amount: safeAmount,
    currency_code: 'USD',
    no_shipping: '2',
  });
  if (params.customRef) {
    query.set('custom', params.customRef.slice(0, 120));
  }
  return `https://www.paypal.com/cgi-bin/webscr?${query.toString()}`;
}

export function buildPayPalSendMoneyUrl(): string {
  return 'https://www.paypal.com/myaccount/transfer/homepage/send';
}

export function buildPayPalPayoutsCsv(
  requests: Array<{
    id: string;
    walletAddress: string;
    amountUsd: number;
    network: string;
    status: string;
    source?: string;
  }>,
): string {
  const pending = requests.filter((r) => r.status !== 'Settled');
  const rows = pending.map((r) => {
    const cleanAddr = String(r.walletAddress || '').replace(/"/g, '""');
    const cleanNote = `BezzlePulse ${r.network} payout (${r.id})`.replace(/"/g, '""');
    return `"${cleanAddr}",${r.amountUsd.toFixed(2)},USD,"${r.id}","${cleanNote}"`;
  });
  return ['RecipientEmailOrPhone,Amount,Currency,ReferenceID,Note', ...rows].join('\n');
}
