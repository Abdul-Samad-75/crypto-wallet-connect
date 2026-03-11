import React from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'w3m-button': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}

export function ConnectWallet() {
  return (
    <div className="relative group inline-block">
      {/* Decorative background glow behind the web3modal button */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-accent rounded-[1rem] blur opacity-30 group-hover:opacity-60 transition duration-500 pointer-events-none"></div>
      <div className="relative">
        <w3m-button balance="show" size="md" />
      </div>
    </div>
  );
}
