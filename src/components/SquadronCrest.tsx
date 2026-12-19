import React from 'react';

interface SquadronCrestProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showMotto?: boolean;
}

export const SquadronCrest: React.FC<SquadronCrestProps> = ({ className = '', size = 'md' }) => {
  const sizeMap = { sm: 'text-xs', md: 'text-sm', lg: 'text-lg', xl: 'text-2xl' };
  return (
    <span className={`inline-flex items-center justify-center font-black tracking-wide text-sky-700 ${sizeMap[size]} ${className}`}>
      Phantom Flight
    </span>
  );
};
