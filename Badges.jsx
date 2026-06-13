import React from 'react';
import { PRIORITY_CONFIG, STATUS_CONFIG, CATEGORY_COLORS } from '../../utils/helpers';
import clsx from 'clsx';

export function PriorityBadge({ priority, showDot = true }) {
  const cfg = PRIORITY_CONFIG[priority] || PRIORITY_CONFIG.Low;
  return (
    <span className={clsx('inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-xs font-semibold', cfg.bg, cfg.color, cfg.border)}>
      {showDot && <span className={clsx('w-1.5 h-1.5 rounded-full', cfg.dot)} />}
      {priority}
    </span>
  );
}

export function StatusBadge({ status, showDot = true }) {
  const cfg = STATUS_CONFIG[status] || STATUS_CONFIG['Open'];
  return (
    <span className={clsx('inline-flex items-center gap-1.5 px-2 py-0.5 rounded-md border text-xs font-semibold', cfg.bg, cfg.color, cfg.border)}>
      {showDot && <span className={clsx('w-1.5 h-1.5 rounded-full', cfg.dot, status === 'In Progress' ? 'animate-pulse' : '')} />}
      {status}
    </span>
  );
}

export function CategoryBadge({ category }) {
  const cls = CATEGORY_COLORS[category] || CATEGORY_COLORS['General'];
  return (
    <span className={clsx('inline-flex items-center px-2 py-0.5 rounded-md border text-xs font-medium', cls)}>
      {category}
    </span>
  );
}
