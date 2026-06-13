import React from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useTickets } from '../../context/TicketContext';
import { CATEGORIES, PRIORITIES, STATUSES } from '../../data/mockData';
import clsx from 'clsx';

export default function FilterBar() {
  const { filters, setFilter, clearFilters, darkMode } = useTickets();
  const hasFilters = Object.values(filters).some(Boolean);

  const base = clsx(
    'h-9 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20',
    darkMode
      ? 'bg-gray-900 border-gray-700 text-white placeholder-gray-500'
      : 'bg-white border-surface-border text-ink placeholder-ink-subtle'
  );

  return (
    <div className="flex flex-wrap items-center gap-2">
      {/* Search */}
      <div className="relative flex-1 min-w-52">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-subtle" />
        <input
          type="text"
          placeholder="Search tickets..."
          value={filters.search}
          onChange={e => setFilter({ search: e.target.value })}
          className={clsx(base, 'pl-9 pr-4 w-full')}
          aria-label="Search tickets"
        />
      </div>

      {/* Status */}
      <select value={filters.status} onChange={e => setFilter({ status: e.target.value })}
        className={clsx(base, 'px-3 pr-8')} aria-label="Filter by status">
        <option value="">All Status</option>
        {STATUSES.map(s => <option key={s}>{s}</option>)}
      </select>

      {/* Priority */}
      <select value={filters.priority} onChange={e => setFilter({ priority: e.target.value })}
        className={clsx(base, 'px-3 pr-8')} aria-label="Filter by priority">
        <option value="">All Priority</option>
        {PRIORITIES.map(p => <option key={p}>{p}</option>)}
      </select>

      {/* Category */}
      <select value={filters.category} onChange={e => setFilter({ category: e.target.value })}
        className={clsx(base, 'px-3 pr-8')} aria-label="Filter by category">
        <option value="">All Categories</option>
        {CATEGORIES.map(c => <option key={c}>{c}</option>)}
      </select>

      {/* Clear */}
      {hasFilters && (
        <button onClick={clearFilters}
          className="flex items-center gap-1.5 px-3 h-9 rounded-xl text-sm font-medium text-danger border border-red-200 bg-red-50 hover:bg-red-100 transition-colors">
          <X size={14} /> Clear
        </button>
      )}
    </div>
  );
}
