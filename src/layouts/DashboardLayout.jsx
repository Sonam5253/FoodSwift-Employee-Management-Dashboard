import { useEffect, useState } from 'react';
import Sidebar from '../components/Sidebar/Sidebar.jsx';
import Header from '../components/Header/Header.jsx';

export default function DashboardLayout({ children, currentRoute, onNavigate }) {
  const [collapsed, setCollapsed] = useState(() => localStorage.getItem('foodswift:sidebar-collapsed') === 'true');
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('foodswift:sidebar-collapsed', String(collapsed));
  }, [collapsed]);

  const handleNavigate = (route, params) => {
    onNavigate(route, params);
    setDrawerOpen(false);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-white">
      <Sidebar
        currentRoute={currentRoute}
        onNavigate={handleNavigate}
        collapsed={collapsed}
        drawerOpen={drawerOpen}
        onCloseDrawer={() => setDrawerOpen(false)}
      />
      <div className={`min-w-0 transition-[padding] duration-300 ease-out ${collapsed ? 'md:pl-[80px]' : 'md:pl-[264px]'}`}>
        <Header
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((value) => !value)}
          onOpenDrawer={() => setDrawerOpen(true)}
        />
        <main className="min-h-[calc(100vh-76px)]">{children}</main>
      </div>
    </div>
  );
}
