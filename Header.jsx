import React from 'react';
import { useLocation } from 'react-router-dom';
import { Moon, Sun, Bell } from 'lucide-react';
import { useTickets } from '../../context/TicketContext';
import clsx from 'clsx';

const TITLES = {
  '/': 'Dashboard',
  '/tickets': 'All Tickets',
  '/create': 'Create Ticket',
  '/analytics': 'Analytics',
};

export default function Header() {
  const { darkMode, toggleDark, stats } = useTickets();
  const location = useLocation();
  const title = TITLES[location.pathname] || 'Ticket Details';

  return (
    <header className={clsx(
      'h-14 flex items-center justify-between px-6 border-b flex-shrink-0',
      darkMode ? 'bg-gray-950 border-gray-800' : 'bg-white border-surface-border'
    )}>
      <div>
        <h1 className={clsx('font-display font-semibold text-lg', darkMode ? 'text-white' : 'text-ink')}>
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-2">
        {/* Notification bell */}
        <button className={clsx('relative w-8 h-8 rounded-lg flex items-center justify-center transition-colors',
          darkMode ? 'text-gray-400 hover:text-white hover:bg-gray-800' : 'text-ink-muted hover:text-ink hover:bg-surface')}>
          <Bell size={16} />
          {stats.open > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-danger" />
          )}
        </button>

        {/* Dark mode toggle */}
        <button onClick={toggleDark}
          className={clsx('w-8 h-8 rounded-lg flex items-center justify-center transition-colors',
            darkMode ? 'text-amber-400 hover:bg-gray-800' : 'text-ink-muted hover:text-ink hover:bg-surface')}>
          {darkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white text-xs font-bold ml-1">
          YO
        </div>
      </div>
    </header>
  );
}
