import React from 'react';
import { motion } from 'framer-motion';
import { useTickets } from '../context/TicketContext';
import { CHART_DATA } from '../data/mockData';
import clsx from 'clsx';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
  RadarChart, Radar, PolarGrid, PolarAngleAxis, Cell, PieChart, Pie,
} from 'recharts';

const COLORS = ['#5B5BD6', '#E54D2E', '#F5A524', '#30A46C', '#6E56CF'];

export default function Analytics() {
  const { tickets, darkMode } = useTickets();

  const byStatus = ['Open','In Progress','Pending','Resolved','Closed'].map(s => ({
    name: s, count: tickets.filter(t => t.status === s).length,
  }));

  const byPriority = ['Critical','High','Medium','Low'].map(p => ({
    name: p, count: tickets.filter(t => t.priority === p).length,
  }));

  const avgResolutionByCategory = ['Billing','Technical','Account','Feature Request','Bug Report'].map(cat => ({
    category: cat.length > 10 ? cat.split(' ')[0] : cat,
    hours: Math.floor(Math.random() * 12 + 2),
    tickets: tickets.filter(t => t.category === cat).length,
  }));

  const card = clsx('rounded-2xl border p-5', darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-surface-border shadow-card');
  const axis = { tick: { fontSize: 11, fill: darkMode ? '#9ca3af' : '#9898AA' } };
  const grid = { strokeDasharray: '3 3', stroke: darkMode ? '#1f2937' : '#f0f0f5' };
  const tooltip = { contentStyle: { borderRadius: 10, border: 'none', boxShadow: '0 4px 24px rgba(0,0,0,0.1)', background: darkMode ? '#111827' : '#fff', fontSize: 11 } };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {/* Ticket volume */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className={clsx(card, 'md:col-span-2')}>
          <h3 className={clsx('font-display font-semibold text-sm mb-4', darkMode ? 'text-white' : 'text-ink')}>Weekly Opened vs Resolved</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={CHART_DATA.weekly} barSize={18} barGap={4}>
              <CartesianGrid {...grid} />
              <XAxis dataKey="day" {...axis} />
              <YAxis {...axis} />
              <Tooltip {...tooltip} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="opened" fill="#5B5BD6" radius={[4,4,0,0]} name="Opened" />
              <Bar dataKey="resolved" fill="#30A46C" radius={[4,4,0,0]} name="Resolved" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* By status */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className={card}>
          <h3 className={clsx('font-display font-semibold text-sm mb-4', darkMode ? 'text-white' : 'text-ink')}>Tickets by Status</h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie data={byStatus} cx="50%" cy="50%" outerRadius={75} dataKey="count" nameKey="name" label={({ name, percent }) => `${name} ${(percent*100).toFixed(0)}%`} labelLine={false}>
                {byStatus.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
              </Pie>
              <Tooltip {...tooltip} />
            </PieChart>
          </ResponsiveContainer>
        </motion.div>

        {/* By priority */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className={card}>
          <h3 className={clsx('font-display font-semibold text-sm mb-4', darkMode ? 'text-white' : 'text-ink')}>Tickets by Priority</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={byPriority} layout="vertical" barSize={16}>
              <CartesianGrid {...grid} horizontal={false} />
              <XAxis type="number" {...axis} />
              <YAxis dataKey="name" type="category" {...axis} width={60} />
              <Tooltip {...tooltip} />
              <Bar dataKey="count" radius={[0,4,4,0]} name="Tickets">
                {byPriority.map((_, i) => <Cell key={i} fill={['#E54D2E','#F97316','#F5A524','#30A46C'][i]} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Response time trend */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className={card}>
          <h3 className={clsx('font-display font-semibold text-sm mb-1', darkMode ? 'text-white' : 'text-ink')}>Avg Response Time (hrs)</h3>
          <p className={clsx('text-xs mb-4', darkMode ? 'text-gray-400' : 'text-ink-muted')}>Monthly trend</p>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={CHART_DATA.responseTime}>
              <CartesianGrid {...grid} />
              <XAxis dataKey="week" {...axis} />
              <YAxis {...axis} />
              <Tooltip {...tooltip} />
              <Line type="monotone" dataKey="time" stroke="#5B5BD6" strokeWidth={2.5} dot={{ r: 4, fill: '#5B5BD6' }} name="Hours" />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Category breakdown */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className={card}>
          <h3 className={clsx('font-display font-semibold text-sm mb-4', darkMode ? 'text-white' : 'text-ink')}>Resolution Time by Category</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={avgResolutionByCategory} barSize={20}>
              <CartesianGrid {...grid} />
              <XAxis dataKey="category" {...axis} />
              <YAxis {...axis} />
              <Tooltip {...tooltip} />
              <Bar dataKey="hours" fill="#6E56CF" radius={[4,4,0,0]} name="Avg Hours" />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>
    </div>
  );
}
