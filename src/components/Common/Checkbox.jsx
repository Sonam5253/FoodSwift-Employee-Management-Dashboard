import { Check } from 'lucide-react';

export default function Checkbox({ checked, onChange, label, className = '' }) {
  return (
    <label className={`inline-flex items-center gap-3 ${className}`}>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange?.(event.target.checked)}
        className="peer sr-only"
      />
      <span className="grid h-[22px] w-[22px] place-items-center rounded-[4px] border border-[#8f969e] bg-white transition peer-checked:border-brand-blue peer-checked:bg-brand-blue">
        {checked ? <Check className="h-4 w-4 text-white" strokeWidth={3} /> : null}
      </span>
      {label ? <span className="text-[14px] text-brand-text">{label}</span> : null}
    </label>
  );
}
