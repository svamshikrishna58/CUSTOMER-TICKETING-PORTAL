import React, { useState, useMemo, useCallback } from 'react';
import { motion } from 'framer-motion';
import { Download, LayoutGrid, List } from 'lucide-react';
import { useTickets } from '../context/TicketContext';
import TicketCard from '../components/tickets/TicketCard';
import FilterBar from '../components/tickets/FilterBar';
import { EmptyState } from '../components/common/States';
import { exportTicketsCSV } from '../utils/helpers';
import { PriorityBadge, StatusBadge, CategoryBadge } from '../components/common/Badges';
import { formatDate } from '../utils/helpers';
import { useNavigate } from 'react-router-dom';
import { TicketCardSkeleton } from '../components/common/Skeleton';
import clsx from 'clsx';

export default function TicketsPage() {
  const { filteredTickets, darkMode, loading } = useTickets();
  const [view, setView] = useState('grid');
  const navigate = useNavigate();

  const handleExport = useCallback(() => exportTicketsCSV(filteredTickets), [filteredTickets]);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex-1">
          <FilterBar />
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          {/* View toggle */}
          <div className={clsx('flex rounded-xl border p-1 gap-1', darkMode ? 'bg-gray-900 border-gray-700' : 'bg-white border-surface-border')}>
            {[{ v: 'grid', Icon: LayoutGrid }, { v: 'list', Icon: List }].map(({ v, Icon }) => (
              <button key={v} onClick={() => setView(v)}
                className={clsx('p-1.5 rounded-lg transition-colors',
                  view === v ? 'bg-primary text-white' : darkMode ? 'text-gray-400 hover:text-white' : 'text-ink-muted hover:text-ink')}>
                <Icon size={15} />
              </button>
            ))}
          </div>
          <button onClick={handleExport}
            className={clsx('flex items-center gap-2 px-3 h-9 rounded-xl border text-sm font-medium transition-colors',
              darkMode ? 'border-gray-700 text-gray-300 hover:bg-gray-800' : 'border-surface-border text-ink-muted hover:bg-surface')}>
            <Download size={14} /> Export
          </button>
        </div>
      </div>

      {/* Count */}
      <div className={clsx('text-xs font-medium', darkMode ? 'text-gray-400' : 'text-ink-muted')}>
        {filteredTickets.length} ticket{filteredTickets.length !== 1 ? 's' : ''}
      </div>

      {/* Tickets */}
      {loading ? (
        view === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <TicketCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div className={clsx('rounded-2xl border overflow-hidden p-4 space-y-4', darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-surface-border')}>
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex items-center gap-4 justify-between py-2.5 border-b last:border-b-0 border-surface-border dark:border-gray-800">
                <div className="w-16 h-4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
                <div className="flex-1 max-w-sm h-4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
                <div className="w-20 h-4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
                <div className="w-20 h-4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
                <div className="w-20 h-4 bg-gray-200 dark:bg-gray-800 rounded animate-pulse" />
              </div>
            ))}
          </div>
        )
      ) : filteredTickets.length === 0 ? (
        <EmptyState title="No tickets match your filters" description="Try adjusting or clearing the active filters." />
      ) : view === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
          {filteredTickets.map((t, i) => <TicketCard key={t.id} ticket={t} index={i} />)}
        </div>
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className={clsx('rounded-2xl border overflow-hidden', darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-surface-border')}>
          <table className="w-full">
            <thead>
              <tr className={clsx('text-left text-xs border-b', darkMode ? 'text-gray-400 border-gray-800' : 'text-ink-muted border-surface-border')}>
                {['ID', 'Title', 'Category', 'Priority', 'Status', 'Created'].map(h => (
                  <th key={h} className="px-4 py-3 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredTickets.map((t, i) => (
                <tr key={t.id} onClick={() => navigate(`/tickets/${t.id}`)}
                  className={clsx('border-b last:border-0 cursor-pointer transition-colors text-sm',
                    darkMode ? 'border-gray-800 hover:bg-gray-800' : 'border-surface-border hover:bg-surface')}
                  role="row" tabIndex={0} onKeyDown={e => e.key === 'Enter' && navigate(`/tickets/${t.id}`)}>
                  <td className="px-4 py-3">
                    <span className={clsx('font-mono text-xs font-semibold', darkMode ? 'text-gray-400' : 'text-ink-subtle')}>{t.id}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={clsx('font-medium line-clamp-1', darkMode ? 'text-white' : 'text-ink')}>{t.title}</span>
                  </td>
                  <td className="px-4 py-3"><CategoryBadge category={t.category} /></td>
                  <td className="px-4 py-3"><PriorityBadge priority={t.priority} /></td>
                  <td className="px-4 py-3"><StatusBadge status={t.status} /></td>
                  <td className={clsx('px-4 py-3 text-xs', darkMode ? 'text-gray-400' : 'text-ink-subtle')}>{formatDate(t.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </motion.div>
      )}
    </div>
  );
}
