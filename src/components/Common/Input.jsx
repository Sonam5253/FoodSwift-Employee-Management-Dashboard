export default function Input({ label, className = '', ...props }) {
  return (
    <label className={`block ${className}`}>
      {label ? <span className="mb-2 block text-[12px] font-semibold text-[#1d1d1f]">{label}</span> : null}
      <input
        className="focus-ring h-10 w-full rounded-[6px] border border-[#d8dde5] bg-white px-3 text-[13px] text-brand-text placeholder:text-[#a1a6ad]"
        {...props}
      />
    </label>
  );
}
