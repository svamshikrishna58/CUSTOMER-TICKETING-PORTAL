import React, { memo } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, User, ArrowRight } from 'lucide-react';
import { PriorityBadge, StatusBadge, CategoryBadge } from '../common/Badges';
import { formatDate, AGENTS } from '../../utils/helpers';
import { AGENTS as AGENTS_DATA } from '../../data/mockData';
import { useTickets } from '../../context/TicketContext';
import clsx from 'clsx';

function TicketCard({ ticket, index = 0 }) {
  const navigate = useNavigate();
  const { darkMode } = useTickets();
  const agent = AGENTS_DATA.find(a => a.id === ticket.agentId);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04, duration: 0.3 }}
      whileHover={{ y: -2 }}
      onClick={() => navigate(`/tickets/${ticket.id}`)}
      className={clsx(
        'group rounded-2xl border p-5 cursor-pointer transition-all duration-200',
        darkMode
          ? 'bg-gray-900 border-gray-800 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5'
          : 'bg-white border-surface-border hover:border-primary/30 hover:shadow-card-hover'
      )}
      role="article"
      tabIndex={0}
      onKeyDown={e => e.key === 'Enter' && navigate(`/tickets/${ticket.id}`)}
      aria-label={`Ticket ${ticket.id}: ${ticket.title}`}
    >
      {/* Top row */}
      <div className="flex items-center justify-between mb-3">
        <span className={clsx('font-mono text-xs font-semibold tracking-wide', darkMode ? 'text-gray-400' : 'text-ink-subtle')}>
          {ticket.id}
        </span>
        <PriorityBadge priority={ticket.priority} />
      </div>

      {/* Title */}
      <h3 className={clsx('font-display font-semibold text-sm mb-2 line-clamp-2 leading-snug group-hover:text-primary transition-colors', darkMode ? 'text-white' : 'text-ink')}>
        {ticket.title}
      </h3>

      {/* Description */}
      <p className={clsx('text-xs line-clamp-2 mb-4', darkMode ? 'text-gray-400' : 'text-ink-muted')}>
        {ticket.description}
      </p>

      {/* Badges row */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        <StatusBadge status={ticket.status} />
        <CategoryBadge category={ticket.category} />
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-3 border-t border-dashed border-surface-border dark:border-gray-800">
        <div className="flex items-center gap-3">
          <div className={clsx('flex items-center gap-1.5 text-xs', darkMode ? 'text-gray-500' : 'text-ink-subtle')}>
            <Calendar size={11} />
            {formatDate(ticket.createdAt)}
          </div>
          {agent && (
            <div className="flex items-center gap-1.5">
              <div className="w-5 h-5 rounded-full bg-gradient-to-br from-primary to-violet-500 flex items-center justify-center text-white text-[9px] font-bold">
                {agent.avatar}
              </div>
              <span className={clsx('text-xs', darkMode ? 'text-gray-500' : 'text-ink-subtle')}>{agent.name.split(' ')[0]}</span>
            </div>
          )}
        </div>
        <ArrowRight size={14} className="text-ink-subtle opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>
    </motion.div>
  );
}

export default memo(TicketCard);
