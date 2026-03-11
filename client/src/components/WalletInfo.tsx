import React from 'react';
import { useAccount, useBalance, useDisconnect, useChainId } from 'wagmi';
import { chains } from '@/config/wagmiConfig';
import { Activity, Wallet, Cpu, ExternalLink, PowerOff } from 'lucide-react';

export function WalletInfo() {
  const { address, isConnected, connector } = useAccount();
  const chainId = useChainId();
  const { disconnect } = useDisconnect();
  
  const { data: balance } = useBalance({
    address,
  });

  const currentChain = chains.find(c => c.id === chainId);

  // Format address for display
  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  if (!isConnected) {
    return (
      <div className="glass-card rounded-2xl p-8 text-center flex flex-col items-center justify-center min-h-[300px]">
        <div className="w-16 h-16 rounded-full bg-secondary/50 flex items-center justify-center mb-4 border border-border">
          <Wallet className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-2xl font-bold mb-2">Not Connected</h3>
        <p className="text-muted-foreground max-w-sm mb-6">
          Connect your wallet to access your portfolio, interact with smart contracts, and explore the decentralized web.
        </p>
        <div className="flex gap-2">
          <div className="h-2 w-2 rounded-full bg-destructive animate-pulse"></div>
          <span className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">Offline</span>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card rounded-2xl p-8 relative overflow-hidden">
      {/* Decorative gradient blob */}
      <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/20 blur-3xl rounded-full pointer-events-none"></div>
      
      <div className="flex items-center justify-between mb-8 relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 flex items-center justify-center shadow-[0_0_15px_rgba(109,40,217,0.2)]">
            <Activity className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-xl font-bold">Dashboard</h2>
            <div className="flex items-center gap-2 mt-1">
              <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.8)]"></div>
              <span className="text-xs text-emerald-400 font-medium">Connected</span>
            </div>
          </div>
        </div>
        <button
          onClick={() => disconnect()}
          className="p-2.5 rounded-xl bg-secondary/80 hover:bg-destructive/20 text-muted-foreground hover:text-destructive border border-border hover:border-destructive/30 transition-all duration-300"
          title="Disconnect Wallet"
        >
          <PowerOff className="w-5 h-5" />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10">
        <div className="bg-secondary/40 border border-border rounded-xl p-5 hover:bg-secondary/60 transition-colors">
          <div className="flex items-center gap-2 text-muted-foreground mb-3">
            <Wallet className="w-4 h-4" />
            <span className="text-sm font-medium">Wallet Address</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-mono text-lg font-semibold tracking-tight text-foreground">
              {address ? formatAddress(address) : '---'}
            </span>
            {address && (
              <a 
                href={currentChain?.blockExplorers?.default.url ? `${currentChain.blockExplorers.default.url}/address/${address}` : '#'}
                target="_blank" 
                rel="noreferrer"
                className="text-primary hover:text-accent transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            )}
          </div>
          {connector && (
             <div className="mt-3 text-xs text-muted-foreground bg-background/50 inline-block px-2 py-1 rounded-md">
               via {connector.name}
             </div>
          )}
        </div>

        <div className="bg-secondary/40 border border-border rounded-xl p-5 hover:bg-secondary/60 transition-colors">
          <div className="flex items-center gap-2 text-muted-foreground mb-3">
            <Cpu className="w-4 h-4" />
            <span className="text-sm font-medium">Network Details</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-lg font-semibold text-foreground">
              {currentChain?.name || 'Unknown Network'}
            </span>
            <span className="text-xs font-mono bg-background/80 px-2 py-1 rounded-md text-muted-foreground border border-border">
              ID: {chainId}
            </span>
          </div>
          
          <div className="mt-4 pt-4 border-t border-border/50">
            <div className="flex items-end justify-between">
               <span className="text-xs text-muted-foreground">Balance</span>
               <div className="text-right">
                 <span className="text-2xl font-bold font-mono tracking-tight glow-accent text-accent">
                   {balance?.formatted ? Number(balance.formatted).toFixed(4) : '0.00'}
                 </span>
                 <span className="text-sm font-medium ml-1 text-muted-foreground">
                   {balance?.symbol || 'ETH'}
                 </span>
               </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
