import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const STORAGE_KEY = 'sidebar-collapsed';
const DESKTOP_QUERY = '(min-width: 1024px)';

const isDesktop = () =>
  typeof window !== 'undefined' && window.matchMedia(DESKTOP_QUERY).matches;

/**
 * Application shell for every signed-in page:
 * collapsible sidebar on the left, top bar + page content on the right.
 */
const AppLayout = ({ children }) => {
  const location = useLocation();

  // Desktop: collapse to an icon rail. Remembered between visits.
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === '1';
    } catch {
      return false;
    }
  });
  // Mobile / tablet: slide-over drawer
  const [mobileOpen, setMobileOpen] = useState(false);
  const [desktop, setDesktop] = useState(isDesktop);

  useEffect(() => {
    const mq = window.matchMedia(DESKTOP_QUERY);
    const onChange = (e) => {
      setDesktop(e.matches);
      if (e.matches) setMobileOpen(false);
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, collapsed ? '1' : '0');
    } catch {
      /* storage unavailable – ignore */
    }
  }, [collapsed]);

  // Close the drawer after navigating
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Close the drawer with Escape
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false);
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const toggle = () => {
    if (desktop) setCollapsed((c) => !c);
    else setMobileOpen((o) => !o);
  };

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Sidebar
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div
        className={`min-h-screen flex flex-col transition-[padding] duration-300 ease-in-out ${
          collapsed ? 'lg:pl-[76px]' : 'lg:pl-64'
        }`}
      >
        <Navbar onToggleSidebar={toggle} sidebarOpen={desktop ? !collapsed : mobileOpen} />
        <main className="app-main flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
};

export default AppLayout;
