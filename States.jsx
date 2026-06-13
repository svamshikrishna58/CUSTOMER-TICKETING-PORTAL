import React from 'react';
import { Inbox, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';

export function EmptyState({ title = 'No tickets found', description = 'Try adjusting your filters or create a new ticket.', action }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="w-14 h-14 rounded-2xl bg-primary-muted flex items-center justify-center mb-4">
        <Inbox size={24} className="text-primary" />
      </div>
      <h3 className="font-display font-semibold text-ink text-base mb-1">{title}</h3>
      <p className="text-ink-muted text-sm max-w-xs mb-5">{description}</p>
      {action || (
        <Link to="/create" className="px-4 py-2 rounded-xl bg-primary text-white text-sm font-medium hover:bg-primary-dark transition-colors">
          Create Ticket
        </Link>
      )}
    </div>
  );
}

export function ErrorState({ message = 'Something went wrong.' }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div className="w-14 h-14 rounded-2xl bg-danger/10 flex items-center justify-center mb-4">
        <AlertTriangle size={24} className="text-danger" />
      </div>
      <h3 className="font-display font-semibold text-ink text-base mb-1">Error</h3>
      <p className="text-ink-muted text-sm">{message}</p>
    </div>
  );
}
