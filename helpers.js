import { format, formatDistanceToNow } from 'date-fns';

export const formatDate = (iso) => format(new Date(iso), 'MMM d, yyyy');
export const formatTime = (iso) => format(new Date(iso), 'h:mm a');
export const timeAgo = (iso) => formatDistanceToNow(new Date(iso), { addSuffix: true });
export const formatDateTime = (iso) => format(new Date(iso), 'MMM d, yyyy · h:mm a');

export const PRIORITY_CONFIG = {
  Critical: { color: 'text-red-600', bg: 'bg-red-50', border: 'border-red-200', dot: 'bg-red-500', ring: 'ring-red-200' },
  High:     { color: 'text-orange-600', bg: 'bg-orange-50', border: 'border-orange-200', dot: 'bg-orange-500', ring: 'ring-orange-200' },
  Medium:   { color: 'text-amber-600', bg: 'bg-amber-50', border: 'border-amber-200', dot: 'bg-amber-400', ring: 'ring-amber-200' },
  Low:      { color: 'text-green-600', bg: 'bg-green-50', border: 'border-green-200', dot: 'bg-green-500', ring: 'ring-green-200' },
};

export const STATUS_CONFIG = {
  'Open':        { color: 'text-blue-700', bg: 'bg-blue-50', border: 'border-blue-200', dot: 'bg-blue-500' },
  'In Progress': { color: 'text-violet-700', bg: 'bg-violet-50', border: 'border-violet-200', dot: 'bg-violet-500' },
  'Pending':     { color: 'text-amber-700', bg: 'bg-amber-50', border: 'border-amber-200', dot: 'bg-amber-500' },
  'Resolved':    { color: 'text-emerald-700', bg: 'bg-emerald-50', border: 'border-emerald-200', dot: 'bg-emerald-500' },
  'Closed':      { color: 'text-gray-600', bg: 'bg-gray-100', border: 'border-gray-200', dot: 'bg-gray-400' },
};

export const CATEGORY_COLORS = {
  'Billing':         'bg-sky-50 text-sky-700 border-sky-200',
  'Technical':       'bg-purple-50 text-purple-700 border-purple-200',
  'Account':         'bg-teal-50 text-teal-700 border-teal-200',
  'Feature Request': 'bg-indigo-50 text-indigo-700 border-indigo-200',
  'Bug Report':      'bg-rose-50 text-rose-700 border-rose-200',
  'General':         'bg-gray-50 text-gray-700 border-gray-200',
};

export function exportTicketsCSV(tickets) {
  const headers = ['ID', 'Title', 'Category', 'Priority', 'Status', 'Created', 'Updated'];
  const rows = tickets.map(t => [t.id, `"${t.title}"`, t.category, t.priority, t.status, formatDate(t.createdAt), formatDate(t.updatedAt)]);
  const csv = [headers, ...rows].map(r => r.join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a'); a.href = url; a.download = 'tickets.csv'; a.click();
  URL.revokeObjectURL(url);
}

export const TIMELINE_ICONS = {
  created:  { color: 'bg-blue-100 text-blue-600' },
  assigned: { color: 'bg-purple-100 text-purple-600' },
  status:   { color: 'bg-amber-100 text-amber-600' },
  comment:  { color: 'bg-gray-100 text-gray-600' },
  resolved: { color: 'bg-emerald-100 text-emerald-600' },
};

export const AGENTS = [
{
id: 1,
name: 'John Smith',
avatar: 'JS'
},
{
id: 2,
name: 'Sarah Johnson',
avatar: 'SJ'
},
{
id: 3,
name: 'Mike Wilson',
avatar: 'MW'
}
];

