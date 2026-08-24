import React from 'react';

export interface SkeletonLoaderProps {
  type?: 'card' | 'table' | 'matrix' | 'form' | 'stats' | 'text';
  count?: number;
  className?: string;
}

export const SkeletonLoader: React.FC<SkeletonLoaderProps> = ({
  type = 'card',
  count = 3,
  className = '',
}) => {
  if (type === 'stats') {
    return (
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 ${className}`}>
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs animate-pulse space-y-3">
            <div className="flex justify-between items-center">
              <div className="h-3 w-20 bg-slate-200 rounded-full" />
              <div className="h-6 w-6 bg-slate-200 rounded-lg" />
            </div>
            <div className="h-7 w-28 bg-slate-200 rounded-lg" />
            <div className="h-2.5 w-36 bg-slate-100 rounded-full" />
          </div>
        ))}
      </div>
    );
  }

  if (type === 'table') {
    return (
      <div className={`bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs animate-pulse ${className}`}>
        <div className="p-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
          <div className="h-4 w-32 bg-slate-200 rounded-md" />
          <div className="h-8 w-24 bg-slate-200 rounded-lg" />
        </div>
        <div className="divide-y divide-slate-100 p-2">
          {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="p-3.5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1">
                <div className="w-8 h-8 rounded-full bg-slate-200 shrink-0" />
                <div className="space-y-1.5 flex-1">
                  <div className="h-3.5 w-1/3 bg-slate-200 rounded-md" />
                  <div className="h-2.5 w-1/4 bg-slate-100 rounded-md" />
                </div>
              </div>
              <div className="h-6 w-16 bg-slate-100 rounded-full shrink-0" />
              <div className="h-4 w-20 bg-slate-200 rounded-md shrink-0" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === 'matrix') {
    return (
      <div className={`bg-white p-6 rounded-2xl border border-slate-200 shadow-xs animate-pulse space-y-4 ${className}`}>
        <div className="flex justify-between items-center pb-2 border-b border-slate-100">
          <div className="h-5 w-48 bg-slate-200 rounded-md" />
          <div className="h-8 w-32 bg-slate-200 rounded-xl" />
        </div>
        <div className="grid grid-cols-6 gap-2">
          {Array.from({ length: 24 }).map((_, i) => (
            <div key={i} className="h-10 bg-slate-100 rounded-lg border border-slate-200/60" />
          ))}
        </div>
      </div>
    );
  }

  if (type === 'form') {
    return (
      <div className={`bg-white p-6 rounded-2xl border border-slate-200 shadow-xs animate-pulse space-y-4 ${className}`}>
        <div className="h-5 w-40 bg-slate-200 rounded-md" />
        <div className="space-y-3">
          <div className="space-y-1">
            <div className="h-3 w-20 bg-slate-200 rounded-md" />
            <div className="h-9 w-full bg-slate-100 rounded-xl" />
          </div>
          <div className="space-y-1">
            <div className="h-3 w-28 bg-slate-200 rounded-md" />
            <div className="h-9 w-full bg-slate-100 rounded-xl" />
          </div>
          <div className="space-y-1">
            <div className="h-3 w-24 bg-slate-200 rounded-md" />
            <div className="h-20 w-full bg-slate-100 rounded-xl" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'text') {
    return (
      <div className={`space-y-2 animate-pulse ${className}`}>
        <div className="h-4 w-full bg-slate-200 rounded-md" />
        <div className="h-4 w-5/6 bg-slate-200 rounded-md" />
        <div className="h-4 w-3/4 bg-slate-100 rounded-md" />
      </div>
    );
  }

  // Default: Cards list
  return (
    <div className={`space-y-3 ${className}`}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs animate-pulse space-y-3">
          <div className="flex justify-between items-center">
            <div className="h-4 w-1/3 bg-slate-200 rounded-md" />
            <div className="h-5 w-16 bg-slate-100 rounded-full" />
          </div>
          <div className="space-y-2">
            <div className="h-3 w-full bg-slate-100 rounded-md" />
            <div className="h-3 w-4/5 bg-slate-100 rounded-md" />
          </div>
          <div className="flex items-center justify-between pt-2 border-t border-slate-100">
            <div className="h-3 w-24 bg-slate-200 rounded-md" />
            <div className="h-7 w-20 bg-slate-200 rounded-lg" />
          </div>
        </div>
      ))}
    </div>
  );
};
