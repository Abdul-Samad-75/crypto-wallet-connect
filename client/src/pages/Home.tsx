import React from 'react';
import { ConnectWallet } from '@/components/ConnectWallet';
import { ChainSwitcher } from '@/components/ChainSwitcher';
import { WalletInfo } from '@/components/WalletInfo';
import { Hexagon, Zap, Shield, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[30%] h-[50%] bg-accent/10 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute top-[30%] left-[50%] translate-x-[-50%] w-[60%] h-[20%] bg-primary/5 rounded-[100%] blur-[80px] pointer-events-none"></div>

      {/* Navigation Bar */}
      <header className="w-full border-b border-white/5 bg-background/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primary to-accent p-[1px]">
              <div className="w-full h-full bg-background rounded-xl flex items-center justify-center">
                <Hexagon className="w-6 h-6 text-foreground" />
              </div>
            </div>
            <span className="font-display font-bold text-xl tracking-tight">Nexus UI</span>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <ChainSwitcher />
            </div>
            <ConnectWallet />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 md:py-20 flex flex-col items-center">
        
        {/* Hero Section */}
        <div className="text-center max-w-3xl mx-auto mb-16 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary border border-border mb-6">
            <Sparkles className="w-4 h-4 text-accent" />
            <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Next-Gen Protocol</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6 leading-tight">
            Decentralized power at your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent glow-text">fingertips.</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 leading-relaxed">
            Seamlessly connect to multiple networks, manage your digital assets, and interact with the future of the web in one stunning interface.
          </p>
        </div>

        {/* Dashboard Section */}
        <div className="w-full max-w-4xl relative z-10">
          <WalletInfo />
        </div>
        
        {/* Features Section (Decorative) */}
        <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-3 gap-6 mt-20 relative z-10">
           <div className="bg-background/40 border border-border/50 rounded-2xl p-6 hover:border-primary/30 transition-colors backdrop-blur-sm group">
             <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
               <Zap className="w-6 h-6 text-primary" />
             </div>
             <h3 className="font-bold text-lg mb-2">Lightning Fast</h3>
             <p className="text-sm text-muted-foreground">Optimized interactions utilizing the latest Wagmi v2 hooks for instantaneous state updates.</p>
           </div>
           
           <div className="bg-background/40 border border-border/50 rounded-2xl p-6 hover:border-accent/30 transition-colors backdrop-blur-sm group">
             <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
               <Shield className="w-6 h-6 text-accent" />
             </div>
             <h3 className="font-bold text-lg mb-2">Secure Core</h3>
             <p className="text-sm text-muted-foreground">Built on top of Viem and standard WalletConnect protocols ensuring your interactions are safe.</p>
           </div>

           <div className="bg-background/40 border border-border/50 rounded-2xl p-6 hover:border-primary/30 transition-colors backdrop-blur-sm group">
             <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
               <Hexagon className="w-6 h-6 text-primary" />
             </div>
             <h3 className="font-bold text-lg mb-2">Multi-Chain</h3>
             <p className="text-sm text-muted-foreground">Seamlessly switch between Ethereum, Polygon, and BSC with our unified interface.</p>
           </div>
        </div>

      </main>
      
      {/* Footer */}
      <footer className="w-full border-t border-white/5 py-8 mt-auto relative z-10 bg-background/30 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-muted-foreground flex flex-col md:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} Nexus Web3 Protocol. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-foreground transition-colors">Terms</a>
            <a href="#" className="hover:text-foreground transition-colors">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors">Docs</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
