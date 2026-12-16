import type { WalletConnection, Web3Network } from '../types';

interface EthereumProvider {
  request: (args: { method: string; params?: unknown[] }) => Promise<unknown>;
}

const CHAIN_MAP: Record<string, Web3Network> = {
  '0x1': 'Ethereum',
  '0x2105': 'Base',
  '0x89': 'Polygon',
  '0xa4b1': 'Arbitrum',
};

const NETWORK_TO_CHAIN_ID: Partial<Record<Web3Network, string>> = {
  Base: '0x2105',
  Polygon: '0x89',
  Ethereum: '0x1',
  Arbitrum: '0xa4b1',
};

export function hasInjectedWallet(): boolean {
  return typeof window !== 'undefined' && Boolean((window as unknown as { ethereum?: EthereumProvider }).ethereum);
}

export function formatShortAddress(address: string): string {
  if (!address) return '';
  if (address === 'in-app:balance-hold') return 'Kept in Balance';
  if (address.startsWith('0x') && address.length >= 10) {
    return `${address.slice(0, 6)}...${address.slice(-4)}`;
  }
  if (address.length > 20) {
    return `${address.slice(0, 16)}...`;
  }
  return address;
}

export function isValidEvmAddress(address: string): boolean {
  return /^0x[a-fA-F0-9]{40}$/.test(address.trim());
}

export async function connectInjectedWallet(): Promise<WalletConnection> {
  const eth = (window as unknown as { ethereum?: EthereumProvider }).ethereum;
  if (!eth) {
    throw new Error('No browser Web3 wallet detected. Connect a demo wallet or enter an EVM address.');
  }

  const accounts = (await eth.request({ method: 'eth_requestAccounts' })) as string[];
  if (!accounts || accounts.length === 0) {
    throw new Error('Wallet connection cancelled.');
  }

  const address = accounts[0];
  const chainIdHex = ((await eth.request({ method: 'eth_chainId' })) as string) || '0x2105';
  const balanceHex = ((await eth.request({
    method: 'eth_getBalance',
    params: [address, 'latest'],
  })) as string) || '0x0';

  const wei = BigInt(balanceHex);
  const ethValue = Number(wei) / 1e18;

  // Request lightweight ownership signature when supported
  let signature: string | undefined;
  try {
    const message = `BezzlePulse Explorer Verification\nAddress: ${address}\nTimestamp: ${new Date().toISOString()}`;
    signature = (await eth.request({
      method: 'personal_sign',
      params: [message, address],
    })) as string;
  } catch {
    // User skipped optional signature; address remains connected
  }

  return {
    address,
    chainIdHex,
    networkName: CHAIN_MAP[chainIdHex.toLowerCase()] || 'Base',
    nativeBalanceEth: ethValue.toFixed(4),
    isDemoWallet: false,
    signature,
  };
}

export async function switchInjectedNetwork(network: Web3Network): Promise<void> {
  const eth = (window as unknown as { ethereum?: EthereumProvider }).ethereum;
  if (!eth) return;
  const targetChainId = NETWORK_TO_CHAIN_ID[network];
  await eth.request({
    method: 'wallet_switchEthereumChain',
    params: [{ chainId: targetChainId }],
  });
}

export function createVerifiedDemoWallet(seedAddress?: string): WalletConnection {
  const validProvided = seedAddress && isValidEvmAddress(seedAddress);
  let address = validProvided ? seedAddress.trim() : '';
  if (!address) {
    const hexChars = '0123456789abcdef';
    let generated = '0x';
    for (let i = 0; i < 40; i++) {
      generated += hexChars[Math.floor(Math.random() * hexChars.length)];
    }
    address = generated;
  }
  return {
    address,
    chainIdHex: '0x2105',
    networkName: 'Base',
    nativeBalanceEth: '0.4280',
    isDemoWallet: true,
  };
}

export function generateSimulatedTxHash(): string {
  const hexChars = '0123456789abcdef';
  let hash = '0x';
  for (let i = 0; i < 64; i++) {
    hash += hexChars[Math.floor(Math.random() * hexChars.length)];
  }
  return hash;
}
