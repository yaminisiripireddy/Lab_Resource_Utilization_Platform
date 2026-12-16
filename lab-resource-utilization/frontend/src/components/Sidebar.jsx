import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

// Configuration for role-based navigation menus (unchanged from the old top navbar)
export const ROLE_MENUS = {
  RESEARCHER: [
    { label: 'Dashboard', path: '/dashboard/researcher' },
    { label: 'Equipment', path: '/researcher/equipment' },
    { label: 'Bookings', path: '/bookings' },
    { label: 'Reports', path: '/researcher/reports' },
  ],

  LAB_TECHNICIAN: [
    { label: 'Dashboard', path: '/dashboard/lab-technician' },
    { label: 'Equipment', path: '/equipment' },
    { label: 'Calibration', path: '/calibrations' },
    { label: 'Maintenance', path: '/maintenance' },
    { label: 'Reports', path: '/reports' },
  ],

  LAB_MANAGER: [
    { label: 'Dashboard', path: '/dashboard/lab-manager' },
    { label: 'Equipment Management', path: '/equipment' },
    { label: 'Calibration', path: '/calibrations' },
    { label: 'Maintenance', path: '/maintenance' },
    { label: 'Bookings', path: '/bookings' },
    { label: 'Utilization', path: '/analytics/utilization' },
    { label: 'Reports', path: '/reports' },
  ],

  DEPARTMENT_HEAD: [
    { label: 'Dashboard', path: '/dashboard/department-head' },
    { label: 'Bookings', path: '/bookings' },
    { label: 'Utilization', path: '/analytics/utilization' },
    { label: 'Reports', path: '/reports' },
  ],

  INSTITUTION_ADMIN: [
    { label: 'Dashboard', path: '/dashboard/institution-admin' },
    { label: 'Users', path: '/users' },
    { label: 'Utilization', path: '/analytics/utilization' },
    { label: 'Reports', path: '/reports' },
  ],

  SYSTEM_ADMIN: [
    { label: 'Dashboard', path: '/dashboard/system-admin' },
    { label: 'Equipment', path: '/equipment' },
    { label: 'Calibration', path: '/calibrations' },
    { label: 'Bookings', path: '/bookings' },
    { label: 'Utilization', path: '/analytics/utilization' },
    { label: 'Maintenance', path: '/maintenance' },
    { label: 'Users', path: '/users' },
    { label: 'Reports', path: '/reports' },
    { label: 'Settings', path: '/settings' },
  ],
};

// Outline icons (24x24) keyed by menu label
const ICONS = {
  Dashboard:
    'M4 5a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zm10 0a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zm10-3a1 1 0 011-1h4a1 1 0 011 1v7a1 1 0 01-1 1h-4a1 1 0 01-1-1v-7z',
  Equipment:
    'M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z',
  Calibration:
    'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4',
  Maintenance:
    'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4',
  Bookings:
    'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
  Utilization:
    'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z',
  Reports:
    'M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z',
  Users:
    'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z',
  Settings:
    'M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z',
};

const iconFor = (label) => ICONS[label] || ICONS[label.split(' ')[0]] || ICONS.Dashboard;

const formatRole = (role) =>
  (role || '')
    .toLowerCase()
    .split('_')
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

/**
 * Left navigation.
 *  - desktop (lg+): always visible; `collapsed` shrinks it to an icon rail
 *  - mobile: off-canvas drawer controlled by `mobileOpen`
 */
const Sidebar = ({ collapsed, mobileOpen, onCloseMobile }) => {
  const { user } = useContext(AuthContext);
  const location = useLocation();

  if (!user) return null;

  const links = ROLE_MENUS[user.role] || [];
  const home = links.length > 0 ? links[0].path : '/';
  // On the mobile drawer we always show the full labelled layout
  const rail = collapsed;

  return (
    <>
      {/* Mobile backdrop */}
      <div
        onClick={onCloseMobile}
        aria-hidden="true"
        className={`fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] transition-opacity duration-300 lg:hidden ${
          mobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      />

      <aside
        aria-label="Primary"
        className={`fixed inset-y-0 left-0 z-40 flex flex-col bg-white border-r border-slate-200
          w-64 transition-[transform,width] duration-300 ease-in-out
          ${mobileOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}
          lg:translate-x-0 lg:shadow-none ${rail ? 'lg:w-[76px]' : 'lg:w-64'}`}
      >
        {/* Brand */}
        <div className={`h-16 shrink-0 flex items-center border-b border-slate-200 px-4 ${rail ? 'lg:justify-center lg:px-0' : ''}`}>
          <Link to={home} className="flex items-center gap-3 min-w-0" title="Lab Resource">
            <div className="shrink-0 w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center shadow-md shadow-purple-500/25">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
              </svg>
            </div>
            <div className={`min-w-0 ${rail ? 'lg:hidden' : ''}`}>
              <p className="font-bold tracking-tight text-slate-900 leading-tight truncate">Lab Resource</p>
              <p className="text-[11px] text-slate-500 leading-tight truncate">Utilization Platform</p>
            </div>
          </Link>
        </div>

        {/* Links */}
        <nav className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-4 space-y-1">
          <p className={`px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400 ${rail ? 'lg:hidden' : ''}`}>
            Menu
          </p>
          {links.map((link) => {
            const isActive = location.pathname.startsWith(link.path);
            return (
              <Link
                key={link.label + link.path}
                to={link.path}
                title={link.label}
                aria-current={isActive ? 'page' : undefined}
                className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-150
                  ${rail ? 'lg:justify-center lg:px-0' : ''}
                  ${isActive
                    ? 'bg-purple-50 text-purple-700'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
              >
                {isActive && (
                  <span className="absolute left-0 top-1/2 -translate-y-1/2 h-6 w-1 rounded-r-full bg-purple-600" />
                )}
                <svg
                  className={`w-5 h-5 shrink-0 ${isActive ? 'text-purple-600' : 'text-slate-400 group-hover:text-slate-600'}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d={iconFor(link.label)} />
                </svg>
                <span className={`truncate ${rail ? 'lg:hidden' : ''}`}>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Signed-in user */}
        <div className={`shrink-0 border-t border-slate-200 p-3 ${rail ? 'lg:flex lg:justify-center' : ''}`}>
          <div className={`flex items-center gap-3 rounded-xl bg-slate-50 border border-slate-200 p-2.5 ${rail ? 'lg:p-1.5 lg:border-0 lg:bg-transparent' : ''}`}
               title={user.name || user.email}>
            <div className="shrink-0 w-9 h-9 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center text-sm font-bold uppercase">
              {(user.name || user.email || '?').charAt(0)}
            </div>
            <div className={`min-w-0 ${rail ? 'lg:hidden' : ''}`}>
              <p className="text-sm font-semibold text-slate-900 truncate leading-tight">{user.name || user.email}</p>
              <p className="text-xs text-slate-500 truncate leading-tight">{formatRole(user.role)}</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
