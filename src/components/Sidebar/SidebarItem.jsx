export default function SidebarItem({ label, icon: Icon, active, separated, route, onNavigate, collapsed }) {
  return (
    <div className={separated ? 'border-t border-brand-line pt-[14px]' : ''}>
      <button
        type="button"
        onClick={() => onNavigate(route)}
        className={[
          'focus-ring flex h-12 w-full items-center rounded-[7px] text-left text-[14px] font-bold uppercase tracking-[0.01em] transition',
          collapsed ? 'justify-center px-0' : 'gap-4 px-4',
          active ? 'border border-brand-blue bg-brand-blueSoft text-[#075bcf]' : 'border border-transparent text-[#151515] hover:bg-gray-50',
        ].join(' ')}
        aria-current={active ? 'page' : undefined}
        aria-label={label}
        title={collapsed ? label : undefined}
      >
        <Icon className={active ? 'h-[22px] w-[22px] text-brand-blue' : 'h-[22px] w-[22px] text-[#676b71]'} strokeWidth={2} />
        {!collapsed ? <span>{label}</span> : null}
      </button>
    </div>
  );
}
