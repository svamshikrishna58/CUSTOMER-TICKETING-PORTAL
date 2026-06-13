import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { toast } from 'react-toastify';
import { Send, AlertCircle } from 'lucide-react';
import { useTickets } from '../context/TicketContext';
import { CATEGORIES, PRIORITIES } from '../data/mockData';
import clsx from 'clsx';

function Field({ label, error, children, required }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-ink-muted mb-1.5">
        {label} {required && <span className="text-danger">*</span>}
      </label>
      {children}
      {error && (
        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-1 mt-1.5 text-xs text-danger">
          <AlertCircle size={11} /> {error}
        </motion.p>
      )}
    </div>
  );
}

export default function CreateTicket() {
  const { addTicket, darkMode } = useTickets();
  const navigate = useNavigate();
  const { register, handleSubmit, watch, reset, formState: { errors, isSubmitting } } = useForm({
    defaultValues: { title: '', category: '', priority: 'Medium', description: '' }
  });

  const desc = watch('description', '');

  const input = clsx(
    'w-full h-10 px-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary',
    darkMode ? 'bg-gray-900 border-gray-700 text-white placeholder-gray-500' : 'bg-white border-surface-border text-ink placeholder-ink-subtle'
  );

  const onSubmit = async (data) => {
    await new Promise(r => setTimeout(r, 600));
    addTicket(data);
    toast.success('Ticket created successfully!', { position: 'bottom-right', autoClose: 3000 });
    reset();
    navigate('/tickets');
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
        className={clsx('rounded-2xl border', darkMode ? 'bg-gray-900 border-gray-800' : 'bg-white border-surface-border shadow-card')}>
        {/* Header */}
        <div className={clsx('px-6 py-5 border-b', darkMode ? 'border-gray-800' : 'border-surface-border')}>
          <h2 className={clsx('font-display font-semibold text-base', darkMode ? 'text-white' : 'text-ink')}>
            Submit a Support Ticket
          </h2>
          <p className={clsx('text-xs mt-0.5', darkMode ? 'text-gray-400' : 'text-ink-muted')}>
            Describe your issue clearly and our team will respond promptly.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-5" noValidate>
          <Field label="Ticket Title" error={errors.title?.message} required>
            <input {...register('title', { required: 'Title is required', minLength: { value: 5, message: 'At least 5 characters' }, maxLength: { value: 100, message: 'Max 100 characters' } })}
              className={input} placeholder="Brief description of the issue" />
          </Field>

          <div className="grid grid-cols-2 gap-4">
            <Field label="Category" error={errors.category?.message} required>
              <select {...register('category', { required: 'Category is required' })} className={clsx(input, 'cursor-pointer')}>
                <option value="">Select category</option>
                {CATEGORIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </Field>
            <Field label="Priority" error={errors.priority?.message}>
              <select {...register('priority')} className={clsx(input, 'cursor-pointer')}>
                {PRIORITIES.map(p => <option key={p}>{p}</option>)}
              </select>
            </Field>
          </div>

          <Field label="Description" error={errors.description?.message} required>
            <div className="relative">
              <textarea {...register('description', { required: 'Description is required', minLength: { value: 20, message: 'At least 20 characters' }, maxLength: { value: 2000, message: 'Max 2000 characters' } })}
                rows={6}
                placeholder="Provide full details: steps to reproduce, expected vs actual behavior, environment, etc."
                className={clsx(input, 'h-auto resize-none pt-3 pb-8')} />
              <div className={clsx('absolute bottom-2.5 right-3 text-xs font-mono', desc.length > 1900 ? 'text-danger' : darkMode ? 'text-gray-500' : 'text-ink-subtle')}>
                {desc.length}/2000
              </div>
            </div>
          </Field>

          {/* Priority visual indicator */}
          {watch('priority') && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
              className={clsx('flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium border',
                watch('priority') === 'Critical' ? 'bg-red-50 border-red-200 text-red-700' :
                watch('priority') === 'High' ? 'bg-orange-50 border-orange-200 text-orange-700' :
                watch('priority') === 'Medium' ? 'bg-amber-50 border-amber-200 text-amber-700' :
                'bg-green-50 border-green-200 text-green-700')}>
              <AlertCircle size={13} />
              {watch('priority') === 'Critical' ? 'Critical tickets are escalated immediately and typically resolved within 2 hours.' :
               watch('priority') === 'High' ? 'High priority tickets are addressed within 4 business hours.' :
               watch('priority') === 'Medium' ? 'Medium priority tickets are resolved within 1 business day.' :
               'Low priority tickets are addressed within 3 business days.'}
            </motion.div>
          )}

          {/* Submit */}
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={() => navigate(-1)}
              className={clsx('px-4 py-2 rounded-xl border text-sm font-medium transition-colors',
                darkMode ? 'border-gray-700 text-gray-300 hover:bg-gray-800' : 'border-surface-border text-ink-muted hover:bg-surface')}>
              Cancel
            </button>
            <button type="submit" disabled={isSubmitting}
              className="flex items-center gap-2 px-5 py-2 bg-primary text-white rounded-xl text-sm font-medium hover:bg-primary-dark transition-colors shadow-sm disabled:opacity-60 disabled:cursor-not-allowed">
              {isSubmitting ? (
                <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Submitting...</>
              ) : (
                <><Send size={15} /> Submit Ticket</>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
