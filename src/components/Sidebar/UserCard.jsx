import { ChevronDown } from 'lucide-react';

export default function UserCard() {
  return (
    <button
      type="button"
      className="focus-ring flex h-[66px] w-full items-center gap-3 rounded-[8px] border border-brand-line px-3 text-left"
      aria-label="Open user menu"
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center overflow-hidden rounded-full bg-[#d5e8ff] text-[13px] font-bold text-brand-blue">
        AS
      </span>
      <span className="min-w-0 flex-1 truncate text-[13px] font-bold uppercase text-[#222]">Akash Sharma</span>
      <ChevronDown className="h-4 w-4 shrink-0 text-brand-muted" />
    </button>
  );
}
