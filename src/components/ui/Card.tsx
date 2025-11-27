import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const Card: React.FC<CardProps> = ({ 
  children, 
  className = '',
  hover = false 
}) => {
  return (
    <div 
      className={`bg-[#24283b] border border-[#414868] rounded-lg overflow-hidden transition-all duration-200 ${
        hover ? 'hover:border-[#7aa2f7] hover:shadow-[0_0_20px_rgba(122,162,247,0.3)] hover:-translate-y-1' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
};
