import React from 'react';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

const Logo: React.FC<LogoProps> = ({ className = '', size = 'md' }) => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-16 h-16'
  };

  const textSizes = {
    sm: 'text-xl',
    md: 'text-2xl',
    lg: 'text-3xl'
  };

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <div className={`${sizes[size]} relative`}>
        <div className="absolute inset-0 bg-gradient-primary rounded-2xl rotate-6 opacity-80"></div>
        <div className="absolute inset-0 bg-gradient-secondary rounded-2xl -rotate-6 opacity-80"></div>
        <div className="relative bg-gradient-primary rounded-2xl flex items-center justify-center">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="w-2/3 h-2/3"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect
              x="2"
              y="6"
              width="20"
              height="12"
              rx="2"
              stroke="white"
              strokeWidth="2"
            />
            <rect
              x="4"
              y="8"
              width="4"
              height="2"
              fill="white"
            />
            <rect
              x="4"
              y="11"
              width="6"
              height="2"
              fill="white"
            />
            <rect
              x="16"
              y="8"
              width="4"
              height="2"
              fill="white"
            />
            <rect
              x="16"
              y="11"
              width="4"
              height="2"
              fill="white"
            />
          </svg>
        </div>
      </div>
      <span className={`font-bold ${textSizes[size]} bg-gradient-primary bg-clip-text text-transparent`}>
        CreditCardGPT
      </span>
    </div>
  );
};

export default Logo;