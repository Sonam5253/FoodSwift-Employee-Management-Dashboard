export default function PrimaryButton({ children, icon: Icon, className = '', ...props }) {
  return (
    <button
      type="button"
      className={`focus-ring inline-flex h-11 items-center justify-center gap-3 rounded-[7px] bg-brand-blue px-6 text-[14px] font-bold uppercase tracking-[0.02em] text-white shadow-[0_5px_14px_rgba(8,103,232,0.25)] transition hover:bg-[#075fd5] ${className}`}
      {...props}
    >
      {Icon ? <Icon className="h-5 w-5" /> : null}
      {children}
    </button>
  );
}
