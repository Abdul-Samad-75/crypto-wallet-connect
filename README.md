# WalletConnect Web3 Dashboard

A production-ready React application integrating WalletConnect using Wagmi v2 and Web3Modal. This project demonstrates connecting wallets, switching networks (Ethereum Mainnet, Polygon, Binance Smart Chain), and viewing wallet details.

## Tech Stack
- React (with Vite)
- WalletConnect v2
- Viem
- Wagmi
- Web3Modal
- Tailwind CSS

## Step-by-Step Implementation

1. **Setting up Wagmi configuration (`client/src/config/wagmiConfig.ts`)**
   - Configured `defaultWagmiConfig` with an array of supported chains: `mainnet`, `polygon`, and `bsc`.
   - Initialized the configuration with our `projectId` to connect to WalletConnect's relay server.

2. **Setting up WalletConnect / Web3Modal (`client/src/App.tsx`)**
   - The `<WagmiProvider>` wraps the application so hooks are available to child components.
   - `createWeb3Modal` is called with the Wagmi configuration, `projectId`, and React Query's `queryClient`.

3. **Connecting Wallet & UI Requirements**
   - `ConnectWallet.tsx` provides the unified connect/disconnect flow utilizing the out-of-the-box `<w3m-button />` component.
   - `ChainSwitcher.tsx` allows the user to switch networks easily using the `<w3m-network-button />` component.
   - `WalletInfo.tsx` uses Wagmi's `useAccount`, `useChainId`, and `useBalance` hooks to seamlessly display the currently connected address, balance, and network.

4. **Detecting Account & Network Changes**
   - Wagmi's hooks automatically trigger React state updates when an event (like a wallet connect/disconnect, network change, or account switch) happens within the user's wallet app (MetaMask, Trust Wallet, etc).

## Local Testing Instructions

1. Install dependencies: `npm install`
2. Start the dev server: `npm run dev`
3. The project will run on the URL shown in your console.
4. **Test Wallet Switching:** Click the connect button, select your desired wallet (MetaMask, Trust Wallet, or WalletConnect).
5. **Test Chain Switching:** Click the network button to seamlessly switch between Ethereum Mainnet, Polygon, and Binance Smart Chain.

