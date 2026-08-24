import React from 'react';
import { Sparkles, Brain, HelpCircle, Eye } from 'lucide-react';
import { AiTagType } from '../../types';

interface AiBadgeProps {
  type: AiTagType;
  confidence?: number;
  onClickRationale?: () => void;
  className?: string;
  size?: 'sm' | 'md';
}

export const AiBadge: React.FC<AiBadgeProps> = ({
  type,
  confidence,
  onClickRationale,
  className = '',
  size = 'md',
}) => {
  const getBadgeStyle = () => {
    switch (type) {
      case 'AI Generated':
        return 'bg-purple-500/10 text-purple-700 border-purple-500/20 hover:bg-purple-500/15';
      case 'AI Suggested':
        return 'bg-violet-500/10 text-violet-700 border-violet-500/20 hover:bg-violet-500/15';
      case 'AI Inferred':
        return 'bg-indigo-500/10 text-indigo-700 border-indigo-500/20 hover:bg-indigo-500/15';
      case 'Needs Review':
        return 'bg-[#FFF7ED] text-[#C2410C] border-[#FED7AA] hover:bg-amber-100/70';
      default:
        return 'bg-purple-500/10 text-purple-700 border-purple-500/20';
    }
  };

  const getIcon = () => {
    switch (type) {
      case 'AI Generated':
        return <Sparkles className="w-3 h-3 text-purple-600 animate-pulse" />;
      case 'AI Suggested':
        return <Brain className="w-3 h-3 text-violet-600" />;
      case 'AI Inferred':
        return <Sparkles className="w-3 h-3 text-indigo-600" />;
      case 'Needs Review':
        return <HelpCircle className="w-3 h-3 text-[#C2410C]" />;
    }
  };

  const sizeClass = size === 'sm' ? 'text-[10px] py-0.5 px-2.5 tracking-wider' : 'text-[11px] py-1 px-3 tracking-wider';

  return (
    <div className={`inline-flex items-center gap-1.5 font-semibold border rounded-full uppercase ${sizeClass} ${getBadgeStyle()} ${className}`}>
      {getIcon()}
      <span className="whitespace-nowrap">{type}</span>
      {confidence !== undefined && (
        <span className="px-1.5 py-0.2 bg-white/90 rounded-full text-[9px] font-bold text-slate-800 border border-slate-200/80 shadow-2xs">
          {confidence}%
        </span>
      )}
      {onClickRationale && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onClickRationale();
          }}
          className="ml-0.5 p-0.5 text-slate-500 hover:text-purple-700 hover:bg-purple-200/60 rounded-full transition-colors"
          title="View AI Rationale"
        >
          <Eye className="w-3 h-3" />
        </button>
      )}
    </div>
  );
};
