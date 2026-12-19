import React from 'react';

interface SquadronCrestProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showMotto?: boolean;
}

export const SquadronCrest: React.FC<SquadronCrestProps> = ({ className = '', size = 'md', showMotto = false }) => {
  const sizeMap = { sm: 'h-8 w-8 text-xs', md: 'h-14 w-14 text-base', lg: 'h-24 w-24 text-2xl', xl: 'h-36 w-36 text-4xl' };
  return (
    <div className={`inline-flex flex-col items-center justify-center select-none ${className}`}>
      <div className={`${sizeMap[size]} flex items-center justify-center rounded-full border-2 border-sky-400 bg-slate-950 font-black tracking-widest text-sky-300 shadow-md`} aria-label="Phantom Flight">PF</div>
      {showMotto && <span className="mt-2 text-[11px] font-semibold uppercase tracking-wider text-sky-700">Phantom Flight</span>}
    </div>
  );
};
