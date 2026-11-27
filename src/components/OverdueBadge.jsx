import { AlertCircleIcon } from './Icons';

export function OverdueBadge() {
  return (
    <span className="inline-flex items-center gap-1 rounded-full border border-[#e07a73]/30 bg-[#e07a73]/10 px-2 py-0.5 text-[11px] font-semibold leading-tight text-[#e07a73]">
      <AlertCircleIcon className="h-3 w-3 shrink-0" />
      <span>Overdue</span>
    </span>
  );
}
