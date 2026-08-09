import React from 'react';
import { cn } from '@/lib/utils';

interface LogoIconProps extends React.SVGProps<SVGSVGElement> {
  className?: string;
  fillColor?: string;
}

export function LogoIcon({ className, fillColor = "currentColor", ...props }: LogoIconProps) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      className={cn("flex-shrink-0", className)}
      {...props}
    >
      <path 
        d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" 
        fill={fillColor} 
      />
      <text 
        x="12" 
        y="12.5" 
        textAnchor="middle" 
        dominantBaseline="central" 
        fontSize="9" 
        fontWeight="900" 
        fill="#ffffff" 
        fontFamily="system-ui, -apple-system, sans-serif"
        letterSpacing="-0.5px"
      >
        JS
      </text>
    </svg>
  );
}
