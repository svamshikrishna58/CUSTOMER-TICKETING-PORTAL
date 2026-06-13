import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown } from 'lucide-react';
import clsx from 'clsx';

export default function StatCard({ label, value, icon: Icon, color, bg, trend, trendLabel, index = 0, darkMode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className={clsx(
        'rounded-2xl border p-5 relative overflow-hidden',
        darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-surface-border shadow-card'
      )}
    >
      {/* Subtle gradient orb */}
      <div className={clsx('absolute -right-4 -top-4 w-20 h-20 rounded-full opacity-10', bg)} />

      <div className="flex items-start justify-between mb-4">
        <div className={clsx('w-10 h-10 rounded-xl flex items-center justify-center', bg)}>
          <Icon size={18} className={color} />
        </div>
        {trend !== undefined && (
          <div className={clsx('flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-lg',
            trend >= 0 ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-500')}>
            {trend >= 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {Math.abs(trend)}%
          </div>
        )}
      </div>

      <div className={clsx('text-3xl font-display font-bold mb-1', darkMode ? 'text-white' : 'text-ink')}>
        {value}
      </div>
      <div className={clsx('text-xs font-medium', darkMode ? 'text-gray-400' : 'text-ink-muted')}>
        {label}
      </div>
      {trendLabel && (
        <div className={clsx('text-xs mt-1', darkMode ? 'text-gray-500' : 'text-ink-subtle')}>
          {trendLabel}
        </div>
      )}
    </motion.div>
  );
}
