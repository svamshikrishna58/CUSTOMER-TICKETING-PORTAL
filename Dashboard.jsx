import React, { Suspense, lazy, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Ticket, AlertCircle, Clock, CheckCircle2, PlusCircle, ArrowRight } from 'lucide-react';
import { useTickets } from '../context/TicketContext';
import StatCard from '../components/dashboard/StatCard';
import TicketCard from '../components/tickets/TicketCard';
import { StatCardSkeleton, TicketCardSkeleton } from '../components/common/Skeleton';
import clsx from 'clsx';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { CHART_DATA } from '../data/mockData';

const COLORS = ['#5B5BD6', '#E54D2E', '#F5A524', '#30A46C', '#6E56CF'];

export default function Dashboard() {
  const { stats, tickets, darkMode, loading } = useTickets();

  const recentTickets = useMemo(() => tickets.slice(0, 4), [tickets]);

  const statItems = [
    { label: 'Total Tickets', value: stats.total, icon: Ticket, color: 'text-primary', bg: 'bg-primary-muted', trend: 12, trendLabel: 'vs last week' },
    { label: 'Open', value: stats.open, icon: AlertCircle, color: 'text-blue-600', bg: 'bg-blue-50', trend: -5, trendLabel: 'vs last week' },
    { label: 'In Progress', value: stats.inProgress, icon: Clock, color: 'text-violet-600', bg: 'bg-violet-50', trend: 8, trendLabel: 'vs last week' },
    { label: 'Resolved', value: stats.resolved, icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: 22, trendLabel: 'vs last week' },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className={clsx('font-display font-semibold text-xl', darkMode ? 'text-white' : 'text-ink')}>
            Good morning 👋
          </h2>
          <p className={clsx('text-sm', darkMode ? 'text-gray-400' : 'text-ink-muted')}>
            Here's what's happening with your support queue.
          </p>
        </div>
        <Link to="/create"
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark transition-colors shadow-sm">
          <PlusCircle size={16} /> New Ticket
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {loading ? (
          Array.from({ length: 4 }).map((_, i) => <StatCardSkeleton key={i} />)
        ) : (
          statItems.map((item, i) => (
            <StatCard key={item.label} {...item} index={i} darkMode={darkMode} />
          ))
        )}
      </div>

      {/* Charts row */}
      {loading ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className={clsx('lg:col-span-2 rounded-2xl border p-5 h-[264px] animate-pulse flex flex-col justify-between', darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-surface-border shadow-card')}>
            <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/4" />
            <div className="h-40 bg-gray-100 dark:bg-gray-800/50 rounded w-full" />
          </div>
          <div className={clsx('rounded-2xl border p-5 h-[264px] animate-pulse flex flex-col justify-between', darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-surface-border shadow-card')}>
            <div className="h-4 bg-gray-200 dark:bg-gray-800 rounded w-1/3" />
            <div className="h-28 w-28 mx-auto bg-gray-100 dark:bg-gray-800/50 rounded-full" />
            <div className="space-y-1.5 mt-2">
              <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-full" />
              <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded w-2/3" />
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Area chart */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
            className={clsx('lg:col-span-2 rounded-2xl border p-5', darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-surface-border shadow-card')}>
            <h3 className={clsx('font-display font-semibold text-sm mb-4', darkMode ? 'text-white' : 'text-ink')}>
              Weekly Ticket Volume
            </h3>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={CHART_DATA.weekly}>
                <defs>
                  <linearGradient id="colorOpened" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5B5BD6" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#5B5BD6" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorResolved" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#30A46C" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#30A46C" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#1f2937' : '#f0f0f5'} />
                <XAxis dataKey="day" tick={{ fontSize: 11, fill: darkMode ? '#9ca3af' : '#9898AA' }} />
                <YAxis tick={{ fontSize: 11, fill: darkMode ? '#9ca3af' : '#9898AA' }} />
                <Tooltip contentStyle={{ borderRadius: 10, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)', background: darkMode ? '#111827' : '#fff', fontSize: 12 }} />
                <Area type="monotone" dataKey="opened" stroke="#5B5BD6" strokeWidth={2} fill="url(#colorOpened)" name="Opened" />
                <Area type="monotone" dataKey="resolved" stroke="#30A46C" strokeWidth={2} fill="url(#colorResolved)" name="Resolved" />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Pie chart */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className={clsx('rounded-2xl border p-5', darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-surface-border shadow-card')}>
            <h3 className={clsx('font-display font-semibold text-sm mb-4', darkMode ? 'text-white' : 'text-ink')}>
              By Category
            </h3>
            <ResponsiveContainer width="100%" height={140}>
              <PieChart>
                <Pie data={CHART_DATA.byCategory} cx="50%" cy="50%" innerRadius={40} outerRadius={65} paddingAngle={3} dataKey="value">
                  {CHART_DATA.byCategory.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: 10, border: 'none', fontSize: 11 }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-1.5 mt-2">
              {CHART_DATA.byCategory.map((item, i) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full" style={{ background: COLORS[i] }} />
                    <span className={clsx('text-xs', darkMode ? 'text-gray-400' : 'text-ink-muted')}>{item.name}</span>
                  </div>
                  <span className={clsx('text-xs font-semibold font-mono', darkMode ? 'text-white' : 'text-ink')}>{item.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* Recent tickets */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className={clsx('font-display font-semibold text-sm', darkMode ? 'text-white' : 'text-ink')}>Recent Tickets</h3>
          <Link to="/tickets" className="flex items-center gap-1 text-xs text-primary hover:underline font-medium">
            View all <ArrowRight size={12} />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => <TicketCardSkeleton key={i} />)
          ) : (
            recentTickets.map((t, i) => <TicketCard key={t.id} ticket={t} index={i} />)
          )}
        </div>
      </div>
    </div>
  );
}
