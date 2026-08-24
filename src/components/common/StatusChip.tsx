import React from 'react';

interface StatusChipProps {
  status: string;
  className?: string;
  size?: 'sm' | 'md';
}

export const StatusChip: React.FC<StatusChipProps> = ({
  status,
  className = '',
  size = 'md',
}) => {
  const getStyle = (s: string) => {
    switch (s) {
      // Active / Approved / Completed / Verified / Enabled / Calculated / Published
      case 'Active':
      case 'Approved':
      case 'Completed':
      case 'Verified':
      case 'Enabled':
      case 'Calculated':
      case 'Published':
      case 'Met Target':
      case 'Mastered':
        return 'bg-[#F0FDF4] text-[#15803D] border-[#BBF7D0]';

      // Processing / Calculating / Scheduled / In Progress / Uploaded
      case 'Processing':
      case 'Calculating':
      case 'Scheduled':
      case 'In Progress':
      case 'Uploaded':
        return 'bg-purple-500/10 text-[#7C3AED] border-purple-500/20 animate-pulse';

      // Review / Needs Review / Gap Identified / Competent / Generated / Reviewed
      case 'Review':
      case 'Needs Review':
      case 'Gap Identified':
      case 'Reviewed':
      case 'Generated':
      case 'Invited':
        return 'bg-[#FFF7ED] text-[#C2410C] border-[#FED7AA]';

      // Draft / Proposed / Queued
      case 'Draft':
      case 'Proposed':
      case 'Queued':
        return 'bg-slate-100 text-slate-700 border-slate-200';

      // Locked / Inactive / Archived / Retired / Disabled / Superseded / Closed
      case 'Locked':
      case 'Inactive':
      case 'Archived':
      case 'Retired':
      case 'Disabled':
      case 'Superseded':
      case 'Closed':
        return 'bg-zinc-100 text-zinc-600 border-zinc-200';

      // Failed / Cancelled / Attention Needed
      case 'Failed':
      case 'Cancelled':
      case 'Attention Needed':
        return 'bg-rose-50 text-rose-700 border-rose-200';

      default:
        return 'bg-purple-500/10 text-purple-700 border-purple-500/20';
    }
  };

  const sizeClasses = size === 'sm' ? 'px-2.5 py-0.5 text-[10px] uppercase font-semibold tracking-wider' : 'px-3 py-1 text-[11px] uppercase font-semibold tracking-wider';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border transition-all duration-150 ${sizeClasses} ${getStyle(
        status
      )} ${className}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-80 shrink-0" />
      <span className="whitespace-nowrap">{status}</span>
    </span>
  );
};
