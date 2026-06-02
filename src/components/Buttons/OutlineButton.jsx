export default function OutlineButton({ children, icon: Icon, className = '', ...props }) {
  return (
    <button
      type="button"
      className={`focus-ring inline-flex h-10 items-center justify-center gap-2 rounded-[7px] border border-brand-blue bg-white px-4 text-[13px] font-bold uppercase tracking-[0.02em] text-brand-blue transition hover:bg-brand-blueSoft ${className}`}
      {...props}
    >
      {Icon ? <Icon className="h-4 w-4" /> : null}
      {children}
    </button>
  );
}
