import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { LayoutDashboard, Ticket, PlusCircle, BarChart3, Settings, Zap, ChevronLeft } from 'lucide-react';
import { useTickets } from '../../context/TicketContext';
import clsx from 'clsx';

const NAV = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/tickets', icon: Ticket, label: 'All Tickets' },
  { to: '/create', icon: PlusCircle, label: 'Create Ticket' },
  { to: '/analytics', icon: BarChart3, label: 'Analytics' },
];

export default function Sidebar() {
  const { sidebarOpen, toggleSidebar, stats, darkMode } = useTickets();
  const location = useLocation();

  return (
    <motion.aside
      animate={{ width: sidebarOpen ? 240 : 68 }}
      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
      className={clsx(
        'relative flex flex-col h-full border-r overflow-hidden flex-shrink-0',
        darkMode ? 'bg-gray-950 border-gray-800' : 'bg-white border-surface-border'
      )}
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-4 py-5 border-b border-surface-border dark:border-gray-800">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center flex-shrink-0">
          <Zap size={16} className="text-white" />
        </div>
        <AnimatePresence>
          {sidebarOpen && (
            <motion.div initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}
              className="overflow-hidden whitespace-nowrap">
              <span className={clsx('font-display font-bold text-base tracking-tight', darkMode ? 'text-white' : 'text-ink')}>
                SupportDesk
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        {NAV.map(({ to, icon: Icon, label }) => {
          const active = to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);
          return (
            <NavLink key={to} to={to}
              className={clsx(
                'flex items-center gap-3 px-2.5 py-2.5 rounded-xl transition-all duration-150 group relative',
                active
                  ? 'bg-primary text-white shadow-sm'
                  : darkMode
                    ? 'text-gray-400 hover:text-white hover:bg-gray-800'
                    : 'text-ink-muted hover:text-ink hover:bg-surface'
              )}
            >
              <Icon size={18} className="flex-shrink-0" />
              <AnimatePresence>
                {sidebarOpen && (
                  <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="text-sm font-medium whitespace-nowrap overflow-hidden">
                    {label}
                  </motion.span>
                )}
              </AnimatePresence>
              {label === 'All Tickets' && stats.open > 0 && (
                <AnimatePresence>
                  {sidebarOpen && (
                    <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      className={clsx('ml-auto text-xs px-1.5 py-0.5 rounded-full font-mono font-semibold',
                        active ? 'bg-white/20 text-white' : 'bg-primary-muted text-primary')}>
                      {stats.open}
                    </motion.span>
                  )}
                </AnimatePresence>
              )}
              {!sidebarOpen && (
                <div className="absolute left-full ml-2 px-2 py-1 bg-gray-900 text-white text-xs rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
                  {label}
                </div>
              )}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom */}
      <div className="px-3 pb-4 space-y-1">
        <button onClick={toggleSidebar}
          className={clsx('w-full flex items-center gap-3 px-2.5 py-2.5 rounded-xl transition-all text-sm font-medium',
            darkMode ? 'text-gray-400 hover:text-white hover:bg-gray-800' : 'text-ink-muted hover:text-ink hover:bg-surface')}>
          <motion.div animate={{ rotate: sidebarOpen ? 0 : 180 }} transition={{ duration: 0.2 }}>
            <ChevronLeft size={18} />
          </motion.div>
          <AnimatePresence>
            {sidebarOpen && (
              <motion.span initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="whitespace-nowrap">
                Collapse
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.aside>
  );
}
