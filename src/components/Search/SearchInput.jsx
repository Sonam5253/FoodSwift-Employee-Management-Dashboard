import { Search } from 'lucide-react';

export default function SearchInput({ value, onChange, placeholder = 'Search employee' }) {
  return (
    <label className="relative block w-[278px] max-w-full">
      <span className="sr-only">{placeholder}</span>
      <Search className="pointer-events-none absolute left-3 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-[#93979d]" />
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        className="focus-ring h-10 w-full rounded-[8px] border border-[#d8dde5] bg-white pl-10 pr-3 text-[14px] text-brand-text placeholder:text-[#a6abb2]"
      />
    </label>
  );
}
