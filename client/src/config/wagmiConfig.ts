import { defaultWagmiConfig } from '@web3modal/wagmi/react/config';
import { createWeb3Modal } from '@web3modal/wagmi/react';
import { mainnet, polygon, bsc } from 'wagmi/chains';

// Get projectId from https://cloud.walletconnect.com
export const projectId = '3fcc6bba6f1de962d911bb5b5c3dba68';

if (!projectId) {
  throw new Error('Project ID is not defined');
}

const metadata = {
  name: 'Nexus Web3 UI',
  description: 'Premium Web3 Frontend Dashboard',
  url: 'https://nexus-web3.app', // origin must match your domain & subdomain
  icons: ['https://avatars.githubusercontent.com/u/37784886']
};

export const chains = [mainnet, polygon, bsc] as const;

// Create wagmiConfig
export const config = defaultWagmiConfig({
  chains,
  projectId,
  metadata,
  enableWalletConnect: true,
  enableInjected: true,
  enableEIP6963: true,
  enableCoinbase: true,
});

// Initialize modal
createWeb3Modal({
  wagmiConfig: config,
  projectId,
  themeMode: 'dark',
  themeVariables: {
    '--w3m-accent': 'hsl(260 100% 65%)',
    '--w3m-border-radius-master': '1rem',
    '--w3m-font-family': 'Manrope, sans-serif',
  }
});
