import React from 'react';

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'w3m-network-button': React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement>;
    }
  }
}

export function ChainSwitcher() {
  return (
    <div className="relative group inline-block">
      <div className="absolute -inset-0.5 bg-gradient-to-r from-secondary to-border rounded-[1rem] blur opacity-40 group-hover:opacity-70 transition duration-500 pointer-events-none"></div>
      <div className="relative">
        <w3m-network-button />
      </div>
    </div>
  );
}
