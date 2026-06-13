import React, { useState, useMemo } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { ArrowLeft, Trash2, MessageSquare, Clock, User, Tag, ChevronDown, Edit } from 'lucide-react';
import { useTickets } from '../context/TicketContext';
import { PriorityBadge, StatusBadge, CategoryBadge } from '../components/common/Badges';
import { formatDateTime, timeAgo, TIMELINE_ICONS } from '../utils/helpers';
import { AGENTS, STATUSES, CATEGORIES, PRIORITIES } from '../data/mockData';
import ConfirmModal from '../components/common/ConfirmModal';
import { ErrorState } from '../components/common/States';
import clsx from 'clsx';

function TimelineEntry({ entry }) {
  const cfg = TIMELINE_ICONS[entry.type] || TIMELINE_ICONS.comment;
  return (
    <div className="flex gap-3">
      <div className={clsx('w-7 h-7 rounded-full flex-shrink-0 flex items-center justify-center text-xs font-bold mt-0.5', cfg.color)}>
        {entry.actor?.split(' ').map(w => w[0]).join('').slice(0, 2)}
      </div>
      <div className="flex-1 pb-4">
        <div className="flex items-baseline gap-2 flex-wrap">
          <span className="text-xs font-semibold text-ink">{entry.actor}</span>
          <span className="text-xs text-ink-subtle">{timeAgo(entry.timestamp)}</span>
        </div>
        <p className={clsx('text-sm mt-1 leading-relaxed',
          entry.type === 'comment' ? 'bg-surface border border-surface-border rounded-xl px-3 py-2 text-ink' : 'text-ink-muted')}>
          {entry.message}
        </p>
      </div>
    </div>
  );
}

function EditTicketModal({ open, onClose, ticket, onSave, darkMode }) {
  const { register, handleSubmit, watch, formState: { errors, isSubmitting } } = useForm({
    defaultValues: {
      title: ticket.title,
      category: ticket.category,
      priority: ticket.priority,
      description: ticket.description,
      agentId: ticket.agentId || '',
    }
  });

  const desc = watch('description', '');

  const input = clsx(
    'w-full h-10 px-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary',
    darkMode ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500' : 'bg-white border-surface-border text-ink placeholder-ink-subtle'
  );

  const labelClass = clsx('block text-xs font-semibold mb-1.5', darkMode ? 'text-gray-300' : 'text-ink-muted');

  const onSubmit = async (data) => {
    const payload = {
      ...data,
      agentId: data.agentId || null,
    };
    await onSave(payload);
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
            className={clsx(
              'rounded-2xl p-6 max-w-xl w-full shadow-2xl max-h-[90vh] overflow-y-auto',
              darkMode ? 'bg-gray-900 text-white border border-gray-800' : 'bg-white text-ink border border-surface-border'
            )}
            onClick={e => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-surface-border dark:border-gray-800 mb-5">
              <h3 className="font-display font-bold text-base">Edit Ticket Details</h3>
              <button type="button" onClick={onClose} className="text-xs font-medium text-ink-subtle hover:text-ink dark:hover:text-white">Close</button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              <div>
                <label className={labelClass}>Ticket Title *</label>
                <input
                  {...register('title', {
                    required: 'Title is required',
                    minLength: { value: 5, message: 'At least 5 characters' },
                    maxLength: { value: 100, message: 'Max 100 characters' }
                  })}
                  className={input}
                  placeholder="Brief description of the issue"
                />
                {errors.title && <p className="text-xs text-danger mt-1">{errors.title.message}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className={labelClass}>Category *</label>
                  <select {...register('category', { required: 'Category is required' })} className={clsx(input, 'cursor-pointer')}>
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                  {errors.category && <p className="text-xs text-danger mt-1">{errors.category.message}</p>}
                </div>

                <div>
                  <label className={labelClass}>Priority *</label>
                  <select {...register('priority')} className={clsx(input, 'cursor-pointer')}>
                    {PRIORITIES.map(p => <option key={p}>{p}</option>)}
                  </select>
                </div>

                <div>
                  <label className={labelClass}>Assignee</label>
                  <select {...register('agentId')} className={clsx(input, 'cursor-pointer')}>
                    <option value="">Unassigned</option>
                    {AGENTS.map(a => <option key={a.id} value={a.id}>{a.name}</option>)}
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass}>Description *</label>
                <div className="relative">
                  <textarea
                    {...register('description', {
                      required: 'Description is required',
                      minLength: { value: 20, message: 'At least 20 characters' },
                      maxLength: { value: 2000, message: 'Max 2000 characters' }
                    })}
                    rows={5}
                    placeholder="Provide full details about the issue..."
                    className={clsx(input, 'h-auto resize-none pt-3 pb-8')}
                  />
                  <div className={clsx('absolute bottom-2 right-3 text-xs font-mono', desc.length > 1900 ? 'text-danger' : darkMode ? 'text-gray-500' : 'text-ink-subtle')}>
                    {desc.length}/2000
                  </div>
                </div>
                {errors.description && <p className="text-xs text-danger mt-1">{errors.description.message}</p>}
              </div>

              <div className="flex gap-3 justify-end pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className={clsx(
                    'px-4 py-2 rounded-xl border text-sm font-medium transition-colors',
                    darkMode ? 'border-gray-700 text-gray-300 hover:bg-gray-800' : 'border-surface-border text-ink-muted hover:bg-surface'
                  )}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark transition-colors shadow-sm disabled:opacity-60"
                >
                  {isSubmitting ? 'Saving...' : 'Save Changes'}
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function TicketDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { tickets, updateStatus, updateTicket, addComment, deleteTicket, darkMode } = useTickets();
  const [comment, setComment] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [editOpen, setEditOpen] = useState(false);

  const ticket = useMemo(() => tickets.find(t => t.id === id), [tickets, id]);
  const agent = useMemo(() => AGENTS.find(a => a.id === ticket?.agentId), [ticket]);

  if (!ticket) return <div className="p-6"><ErrorState message={`Ticket ${id} not found.`} /></div>;

  const handleStatusChange = (e) => {
    updateStatus(ticket.id, e.target.value);
    toast.info(`Status updated to ${e.target.value}`, { position: 'bottom-right', autoClose: 2000 });
  };

  const handleComment = (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    addComment(ticket.id, comment.trim());
    setComment('');
    toast.success('Comment added', { position: 'bottom-right', autoClose: 2000 });
  };

  const handleDelete = () => {
    deleteTicket(ticket.id);
    toast.error('Ticket deleted', { position: 'bottom-right', autoClose: 2000 });
    navigate('/tickets');
  };

  const handleSave = async (data) => {
    await updateTicket(ticket.id, data);
    toast.success('Ticket updated successfully', { position: 'bottom-right', autoClose: 2000 });
  };

  const card = clsx('rounded-2xl border p-5', darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-surface-border shadow-card');

  return (
    <div className="p-6 max-w-5xl mx-auto">
      {/* Back */}
      <button onClick={() => navigate(-1)}
        className={clsx('flex items-center gap-1.5 text-sm mb-5 transition-colors', darkMode ? 'text-gray-400 hover:text-white' : 'text-ink-muted hover:text-ink')}>
        <ArrowLeft size={15} /> Back to Tickets
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main */}
        <div className="lg:col-span-2 space-y-4">
          {/* Header card */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className={card}>
            <div className="flex items-start justify-between gap-4 mb-3">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <span className={clsx('font-mono text-xs font-semibold', darkMode ? 'text-gray-400' : 'text-ink-subtle')}>{ticket.id}</span>
                  <CategoryBadge category={ticket.category} />
                </div>
                <h1 className={clsx('font-display font-bold text-lg leading-snug', darkMode ? 'text-white' : 'text-ink')}>
                  {ticket.title}
                </h1>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button type="button" onClick={() => setEditOpen(true)}
                  className={clsx('w-8 h-8 rounded-xl flex items-center justify-center transition-colors', darkMode ? 'text-gray-400 hover:bg-gray-800 hover:text-white' : 'text-ink-muted hover:bg-surface hover:text-ink')}
                  title="Edit Ticket">
                  <Edit size={15} />
                </button>
                <button type="button" onClick={() => setConfirmDelete(true)}
                  className={clsx('w-8 h-8 rounded-xl flex items-center justify-center text-danger transition-colors', darkMode ? 'hover:bg-red-950/20' : 'hover:bg-red-50')}
                  title="Delete Ticket">
                  <Trash2 size={15} />
                </button>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 mb-4">
              <PriorityBadge priority={ticket.priority} />
              <StatusBadge status={ticket.status} />
            </div>
            <p className={clsx('text-sm leading-relaxed', darkMode ? 'text-gray-300' : 'text-ink-muted')}>
              {ticket.description}
            </p>
          </motion.div>

          {/* Timeline */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className={card}>
            <h3 className={clsx('font-display font-semibold text-sm mb-4', darkMode ? 'text-white' : 'text-ink')}>
              Activity Timeline
            </h3>
            <div className="relative">
              <div className="absolute left-3.5 top-0 bottom-0 w-px bg-surface-border dark:bg-gray-800" />
              <div className="space-y-2 relative">
                {ticket.timeline.map(entry => <TimelineEntry key={entry.id} entry={entry} />)}
              </div>
            </div>

            {/* Comment box */}
            <form onSubmit={handleComment} className={clsx('mt-4 pt-4 border-t', darkMode ? 'border-gray-800' : 'border-surface-border')}>
              <div className="flex gap-3">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-violet-500 flex items-center justify-center text-white text-[9px] font-bold flex-shrink-0 mt-0.5">
                  YO
                </div>
                <div className="flex-1">
                  <textarea value={comment} onChange={e => setComment(e.target.value)}
                    placeholder="Add a comment or update..."
                    rows={3}
                    className={clsx('w-full px-3 py-2 rounded-xl border text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all',
                      darkMode ? 'bg-gray-800 border-gray-700 text-white placeholder-gray-500' : 'bg-surface border-surface-border text-ink placeholder-ink-subtle')} />
                  <div className="flex justify-end mt-2">
                    <button type="submit" disabled={!comment.trim()}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-primary text-white rounded-lg text-xs font-medium hover:bg-primary-dark transition-colors disabled:opacity-50">
                      <MessageSquare size={12} /> Post
                    </button>
                  </div>
                </div>
              </div>
            </form>
          </motion.div>
        </div>

        {/* Sidebar metadata */}
        <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }} className="space-y-4">
          {/* Status change */}
          <div className={card}>
            <h3 className={clsx('font-display font-semibold text-xs mb-3', darkMode ? 'text-gray-300' : 'text-ink-muted')}>
              STATUS
            </h3>
            <div className="relative">
              <select value={ticket.status} onChange={handleStatusChange}
                className={clsx('w-full h-9 pl-3 pr-8 rounded-xl border text-sm font-medium appearance-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary/20',
                  darkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-surface border-surface-border text-ink')}>
                {STATUSES.map(s => <option key={s}>{s}</option>)}
              </select>
              <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-subtle pointer-events-none" />
            </div>
          </div>

          {/* Metadata */}
          <div className={card}>
            <h3 className={clsx('font-display font-semibold text-xs mb-3', darkMode ? 'text-gray-300' : 'text-ink-muted')}>
              DETAILS
            </h3>
            <div className="space-y-3">
              {[
                { icon: Clock, label: 'Created', value: formatDateTime(ticket.createdAt) },
                { icon: Clock, label: 'Updated', value: timeAgo(ticket.updatedAt) },
                { icon: Tag, label: 'Tags', value: ticket.tags?.join(', ') || 'None' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex gap-2.5">
                  <Icon size={14} className="text-ink-subtle flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-ink-subtle">{label}</div>
                    <div className={clsx('text-xs font-medium mt-0.5', darkMode ? 'text-gray-300' : 'text-ink')}>{value}</div>
                  </div>
                </div>
              ))}
              {agent && (
                <div className="flex gap-2.5">
                  <User size={14} className="text-ink-subtle flex-shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs text-ink-subtle">Assigned to</div>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-violet-500 flex items-center justify-center text-white text-[9px] font-bold">
                        {agent.avatar}
                      </div>
                      <div>
                        <div className={clsx('text-xs font-medium', darkMode ? 'text-white' : 'text-ink')}>{agent.name}</div>
                        <div className="text-xs text-ink-subtle">{agent.role}</div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <ConfirmModal open={confirmDelete} title="Delete Ticket"
        message={`Are you sure you want to delete ${ticket.id}? This action cannot be undone.`}
        onConfirm={handleDelete} onCancel={() => setConfirmDelete(false)} confirmLabel="Delete Ticket" />

      <EditTicketModal open={editOpen} onClose={() => setEditOpen(false)} ticket={ticket} onSave={handleSave} darkMode={darkMode} />
    </div>
  );
}
