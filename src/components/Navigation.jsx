import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context';
import {
  LayoutDashboard,
  DoorOpen,
  Calendar,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  Home,
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/dashboard' },
  { id: 'rooms', label: 'Rooms', icon: DoorOpen, href: '/rooms' },
  { id: 'reservations', label: 'Reservations', icon: Calendar, href: '/reservations' },
  { id: 'clients', label: 'Clients', icon: Users, href: '/clients' },
  { id: 'settings', label: 'Settings', icon: Settings, href: '/settings' },
];

export function Sidebar({ isOpen, onClose }) {
  const location = useLocation();

  return (
    <>
      {/* Backdrop for mobile */}
      {isOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden" onClick={onClose}></div>
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed md:static
          inset-y-0 left-0
          w-64
          h-screen
          bg-white dark:bg-neutral-800
          border-r border-neutral-200 dark:border-neutral-700
          flex flex-col
          transition-transform duration-300 ease-in-out
          z-40
          ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
        `}
      >
        {/* Logo */}
        <div className="px-6 py-4 border-b border-neutral-200 dark:border-neutral-700">
          <Link to="/dashboard" className="flex items-center gap-2 font-bold text-lg text-primary-600 dark:text-primary-400">
            <Home className="w-6 h-6" />
            MyRooms
          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.href;
            return (
              <Link
                key={item.id}
                to={item.href}
                onClick={onClose}
                className={`
                  flex items-center gap-3 px-4 py-2.5 rounded-lg
                  transition-colors duration-200
                  ${
                    isActive
                      ? 'bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 font-medium'
                      : 'text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700'
                  }
                `}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}

export function Navbar({ onMenuOpen }) {
  const { user, logout } = useAuth();
  const [profileOpen, setProfileOpen] = useState(false);

  return (
    <nav className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 sticky top-0 z-30">
      <div className="px-4 py-3 flex items-center justify-between">
        {/* Mobile menu button */}
        <button onClick={onMenuOpen} className="md:hidden p-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg">
          <Menu className="w-5 h-5" />
        </button>

        {/* Center spacer */}
        <div className="flex-1"></div>

        {/* User profile */}
        <div className="relative">
          <button
            onClick={() => setProfileOpen(!profileOpen)}
            className="flex items-center gap-2 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg px-3 py-2 transition-colors"
          >
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-8 h-8 rounded-full object-cover border border-neutral-200 dark:border-neutral-600"
            />
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium text-neutral-900 dark:text-neutral-100">{user?.name}</p>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">{user?.role}</p>
            </div>
          </button>

          {/* Profile dropdown */}
          {profileOpen && (
            <>
              <div className="fixed inset-0 z-20" onClick={() => setProfileOpen(false)}></div>
              <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-neutral-800 rounded-lg shadow-lg border border-neutral-200 dark:border-neutral-700 py-1 z-30">
                <button
                  onClick={() => {
                    logout();
                    setProfileOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-sm text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors flex items-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
