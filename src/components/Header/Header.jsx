import { Bell, Menu } from 'lucide-react';

export default function Header({ collapsed, onToggleCollapse, onOpenDrawer }) {
  return (
    <header className="flex h-[76px] items-center justify-between border-b border-brand-line bg-white px-8 lg:px-10 xl:px-12">
      <button
        type="button"
        onClick={() => {
          if (window.innerWidth < 768) onOpenDrawer();
          else onToggleCollapse();
        }}
        className="focus-ring flex items-center gap-3 text-[14px] font-semibold uppercase tracking-[0.02em] text-brand-muted"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        <Menu className="h-5 w-5" />
        <span className="hidden sm:inline">{collapsed ? 'Expand' : 'Collapse'}</span>
      </button>
      <button
        type="button"
        className="focus-ring grid h-11 w-11 place-items-center rounded-[8px] border border-[#9aa0a6] text-[#3f4246]"
        aria-label="Notifications"
      >
        <Bell className="h-5 w-5" />
      </button>
    </header>
  );
}
