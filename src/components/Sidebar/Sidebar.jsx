import { ClipboardList, Globe2, Grid2X2, HelpCircle, Lock, ScrollText, Users } from 'lucide-react';
import SidebarItem from './SidebarItem.jsx';
import UserCard from './UserCard.jsx';

const menu = [
  { label: 'Dashboard', icon: Grid2X2, route: 'dashboard' },
  { label: 'Restaurants', icon: Globe2, route: 'restaurants' },
  { label: 'Deliveries', icon: ClipboardList, route: 'deliveries' },
  { label: 'Grublock', icon: Lock, route: 'grublock' },
  { label: 'Employees', icon: Users, route: 'employees' },
  { label: 'System Logs', icon: ScrollText, route: 'logs' },
  { label: 'Help', icon: HelpCircle, route: 'help' },
];

export default function Sidebar({ currentRoute, onNavigate, collapsed, drawerOpen, onCloseDrawer }) {
  return (
    <>
      <button
        type="button"
        aria-label="Close sidebar drawer"
        onClick={onCloseDrawer}
        className={`fixed inset-0 z-20 bg-black/25 transition-opacity md:hidden ${drawerOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      />
      <aside className={[
        'fixed inset-y-0 left-0 z-30 flex flex-col border-r border-brand-line bg-white py-8 transition-all duration-300 ease-out',
        collapsed ? 'w-[80px] px-3' : 'w-[264px] px-6',
        drawerOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0',
      ].join(' ')}
      >
      <button
        type="button"
        onClick={() => onNavigate('dashboard')}
        className={`mb-11 text-[28px] font-extrabold leading-none tracking-[-0.01em] text-brand-blue focus-ring ${collapsed ? 'w-full text-center text-[20px]' : 'w-fit'}`}
      >
        {collapsed ? 'FS' : 'FoodSwift'}
      </button>

      <nav className="space-y-[14px]" aria-label="Main navigation">
        {menu.map((item, index) => (
          <SidebarItem
            key={item.label}
            {...item}
            active={
              item.route === currentRoute
              || (item.route === 'employees' && (currentRoute === 'suspended' || currentRoute === 'employee-logs'))
            }
            separated={index === 5}
            collapsed={collapsed}
            onNavigate={onNavigate}
          />
        ))}
      </nav>

      <div className={`mt-auto space-y-5 pb-1 ${collapsed ? 'hidden' : ''}`}>
        <div className="space-y-[15px] text-[13px] font-semibold uppercase tracking-[0.01em] text-brand-muted">
          <button type="button" className="block focus-ring">Privacy Policy</button>
          <button type="button" className="block focus-ring">Terms of Service</button>
        </div>
        <UserCard />
      </div>
    </aside>
    </>
  );
}
