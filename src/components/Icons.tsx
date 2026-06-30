import React from 'react';

export function CrossIcon({ className }: { className?: string }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path d="M10.5 0H13.5V10.5H24V13.5H13.5V24H10.5V13.5H0V10.5H10.5V0Z" fill="currentColor"/>
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <div className={`flex items-center ${className}`}>
      <img src="https://gerarclientes.com.br/wp-content/uploads/2026/06/Design-sem-nome-1.png" alt="Pinheiro & Morates Logo" className="h-12 md:h-14 w-auto object-contain" />
    </div>
  )
}
