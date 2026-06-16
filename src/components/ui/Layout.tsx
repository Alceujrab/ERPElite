import { ReactNode } from 'react';
import { cn } from '../../utils';

interface CardProps {
  children: ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div className={cn("bg-[#141417] rounded-2xl border border-white/5 overflow-hidden", className)}>
      {children}
    </div>
  );
}

export function CardHeader({ children, className }: CardProps) {
  return (
    <div className={cn("px-6 py-4 border-b border-white/5 font-semibold text-white flex items-center justify-between", className)}>
      {children}
    </div>
  );
}

export function CardContent({ children, className }: CardProps) {
  return (
    <div className={cn("p-6", className)}>
      {children}
    </div>
  );
}

export function Badge({ children, variant = 'gray' }: { children: ReactNode, variant?: 'gray' | 'green' | 'blue' | 'yellow' | 'red' }) {
  const variants = {
    gray: 'bg-white/10 text-slate-400',
    green: 'bg-green-500/20 text-green-400',
    blue: 'bg-blue-500/20 text-blue-400',
    yellow: 'bg-amber-500/20 text-amber-500',
    red: 'bg-red-500/20 text-red-400',
  };
  
  return (
    <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-medium whitespace-nowrap", variants[variant])}>
      {children}
    </span>
  );
}
