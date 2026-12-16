import React, { useContext, useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import {
  getMyNotifications,
  markAllAsRead
} from "../services/notificationService";
import { ROLE_MENUS } from './Sidebar';

/**
 * Top bar shown next to the sidebar.
 * Holds the sidebar toggle, the current section title, notifications and the profile menu.
 * (Notification + logout behaviour is unchanged from the previous navbar.)
 */
const Navbar = ({ onToggleSidebar, sidebarOpen }) => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  const [notifications, setNotifications] = useState([]);

  const unreadCount = notifications.filter(
      n => !n.read
  ).length;

  const profileRef = useRef(null);
  const notificationRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setNotificationOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const fetchNotifications = async () => {

    try{

      const data = await getMyNotifications();

      setNotifications(data);

    }

    catch(error){

      console.error(error);

    }

  };

  useEffect(() => {

    if (user) {

      fetchNotifications();

    }

  }, [user]);

  if (!user) return null;

  // Section title = the menu entry that matches the current URL
  const authorizedLinks = ROLE_MENUS[user.role] || [];
  const currentSection = authorizedLinks.find(l => location.pathname.startsWith(l.path));

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="h-full px-4 sm:px-6 flex items-center justify-between gap-4">

        {/* Sidebar toggle + section title */}
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label={sidebarOpen ? "Close sidebar" : "Open sidebar"}
            aria-expanded={sidebarOpen}
            className="w-10 h-10 shrink-0 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 flex items-center justify-center transition cursor-pointer"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h10" />
            </svg>
          </button>
          {currentSection && (
            <h1 className="text-base sm:text-lg font-semibold text-slate-900 truncate">
              {currentSection.label}
            </h1>
          )}
        </div>

        <div className="flex items-center gap-3">

          {/* Notification Bell */}
          <div className="relative" ref={notificationRef}>

            <button

                onClick={async () => {

                  setNotificationOpen(!notificationOpen);

                  if (!notificationOpen) {

                    await markAllAsRead();

                    fetchNotifications();

                  }

                }}

                aria-label="Notifications"
                className="relative w-10 h-10 rounded-xl border border-slate-200 bg-white hover:bg-slate-100 text-slate-600 hover:text-slate-900 flex items-center justify-center transition cursor-pointer"

            >

              <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
              >
                <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0a3 3 0 11-6 0h6z"
                />
              </svg>

              {unreadCount > 0 && (

                  <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 bg-red-500 text-white text-[11px] font-semibold rounded-full flex items-center justify-center ring-2 ring-white">

                    {unreadCount}

                </span>

              )}

            </button>

            {notificationOpen && (

                <div className="absolute right-0 mt-3 w-[calc(100vw-2rem)] sm:w-96 max-h-[500px] bg-white rounded-2xl border border-slate-200 shadow-xl z-50 overflow-hidden">
                  <div className="px-5 py-4 border-b border-slate-200 bg-slate-50">

                    <h2 className="text-slate-900 font-bold text-base">
                      Notifications
                    </h2>

                  </div>

                  {notifications.length === 0 ? (

                      <div className="p-8 text-slate-500 text-center text-sm">
                        No notifications
                      </div>

                  ) : (

                      <div className="max-h-[420px] overflow-y-auto">

                        {notifications.map(notification => (
                          <div
                              key={notification.id}
                              onClick={() => {
                                setNotificationOpen(false);
                                navigate('/bookings?tab=all');
                              }}
                              className="px-5 py-4 border-b border-slate-100 hover:bg-slate-50 transition duration-200 cursor-pointer"
                          >
                            <h3 className="text-slate-900 font-semibold text-sm">
                              {notification.title}
                            </h3>

                            <p className="text-slate-600 text-sm mt-1 leading-relaxed">
                              {notification.message}
                            </p>

                            <p className="text-slate-400 text-xs mt-2">
                              {new Date(notification.createdAt).toLocaleString()}
                            </p>
                          </div>
                        ))}

                      </div>

                  )}

                </div>

            )}

          </div>

         {/* User Profile & Actions */}
        <div className="relative flex items-center shrink-0" ref={profileRef}>
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 pl-1.5 pr-3 h-10 rounded-xl bg-white border border-slate-200 hover:bg-slate-100 transition duration-200 cursor-pointer"
          >
            <div className="w-7 h-7 rounded-full bg-purple-100 flex items-center justify-center text-purple-700">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
            </div>
            <span className="hidden sm:inline text-sm font-medium text-slate-700">Profile</span>
            <svg className="hidden sm:block w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" /></svg>
          </button>

          {dropdownOpen && (

              <div className="absolute right-0 top-12 w-64 bg-white border border-slate-200 rounded-2xl shadow-xl overflow-hidden z-50">

                <div className="px-4 py-3 border-b border-slate-200 bg-slate-50">
                  <p className="text-sm font-semibold text-slate-900 truncate">{user.name || user.email}</p>
                  {user.name && user.email && (
                    <p className="text-xs text-slate-500 truncate">{user.email}</p>
                  )}
                </div>

                <button
                    onClick={() => {
                      navigate("/profile");
                      setDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-3 hover:bg-slate-50 text-slate-700 text-sm flex items-center gap-3 cursor-pointer"
                >
                  <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                  <span>View Profile</span>
                </button>

                <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-3 hover:bg-red-50 text-red-600 text-sm flex items-center gap-3 border-t border-slate-100 cursor-pointer"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                  <span>Logout</span>
                </button>

              </div>

          )}
        </div>
      </div>
      </div>
    </header>
  );
};

export default Navbar;
