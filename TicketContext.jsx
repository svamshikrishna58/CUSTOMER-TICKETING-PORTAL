import React, { createContext, useContext, useReducer, useCallback, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { MOCK_TICKETS } from '../data/mockData';

const TicketContext = createContext(null);

const initialState = {
  tickets: [],
  filters: { search: '', status: '', priority: '', category: '' },
  darkMode: typeof window !== 'undefined' ? localStorage.getItem('darkMode') === 'true' : false,
  sidebarOpen: true,
  loading: true,
};

function ticketReducer(state, action) {
  switch (action.type) {
    case 'INITIAL_LOAD': {
      return { ...state, tickets: action.payload, loading: false };
    }
    case 'ADD_TICKET': {
      const newTicket = {
        ...action.payload,
        id: `TKT-${1000 + state.tickets.length + 1}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        agentId: null,
        tags: [],
        timeline: [{ id: uuidv4(), type: 'created', message: 'Ticket created', timestamp: new Date().toISOString(), actor: 'You' }],
      };
      return { ...state, tickets: [newTicket, ...state.tickets] };
    }
    case 'UPDATE_TICKET': {
      return {
        ...state,
        tickets: state.tickets.map(t => {
          if (t.id !== action.payload.id) return t;
          const entry = { id: uuidv4(), type: 'comment', message: 'Ticket details updated', timestamp: new Date().toISOString(), actor: 'You' };
          return { ...t, ...action.payload.data, updatedAt: new Date().toISOString(), timeline: [...t.timeline, entry] };
        }),
      };
    }
    case 'UPDATE_STATUS': {
      return {
        ...state,
        tickets: state.tickets.map(t => {
          if (t.id !== action.payload.id) return t;
          const entry = { id: uuidv4(), type: 'status', message: `Status changed to ${action.payload.status}`, timestamp: new Date().toISOString(), actor: 'Agent' };
          return { ...t, status: action.payload.status, updatedAt: new Date().toISOString(), timeline: [...t.timeline, entry] };
        }),
      };
    }
    case 'ADD_COMMENT': {
      return {
        ...state,
        tickets: state.tickets.map(t => {
          if (t.id !== action.payload.id) return t;
          const entry = { id: uuidv4(), type: 'comment', message: action.payload.comment, timestamp: new Date().toISOString(), actor: 'You' };
          return { ...t, updatedAt: new Date().toISOString(), timeline: [...t.timeline, entry] };
        }),
      };
    }
    case 'DELETE_TICKET':
      return { ...state, tickets: state.tickets.filter(t => t.id !== action.payload) };
    case 'SET_FILTER':
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case 'CLEAR_FILTERS':
      return { ...state, filters: { search: '', status: '', priority: '', category: '' } };
    case 'TOGGLE_DARK':
      return { ...state, darkMode: !state.darkMode };
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen };
    default:
      return state;
  }
}

export function TicketProvider({ children }) {
  const [state, dispatch] = useReducer(ticketReducer, initialState);

  // Initial load from localStorage
  useEffect(() => {
    const savedTickets = localStorage.getItem('support_tickets');
    let loadedTickets = MOCK_TICKETS;
    if (savedTickets) {
      try {
        loadedTickets = JSON.parse(savedTickets);
      } catch (e) {
        console.error('Error parsing tickets from localStorage', e);
      }
    } else {
      localStorage.setItem('support_tickets', JSON.stringify(MOCK_TICKETS));
    }

    const timer = setTimeout(() => {
      dispatch({ type: 'INITIAL_LOAD', payload: loadedTickets });
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  // Save to localStorage when tickets change
  useEffect(() => {
    if (!state.loading) {
      localStorage.setItem('support_tickets', JSON.stringify(state.tickets));
    }
  }, [state.tickets, state.loading]);

  // Persist dark mode class on document element
  useEffect(() => {
    localStorage.setItem('darkMode', String(state.darkMode));
    if (state.darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [state.darkMode]);

  const addTicket = useCallback((data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        dispatch({ type: 'ADD_TICKET', payload: data });
        resolve();
      }, 600);
    });
  }, []);

  const updateTicket = useCallback((id, data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        dispatch({ type: 'UPDATE_TICKET', payload: { id, data } });
        resolve();
      }, 600);
    });
  }, []);

  const updateStatus = useCallback((id, status) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        dispatch({ type: 'UPDATE_STATUS', payload: { id, status } });
        resolve();
      }, 500);
    });
  }, []);

  const addComment = useCallback((id, comment) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        dispatch({ type: 'ADD_COMMENT', payload: { id, comment } });
        resolve();
      }, 500);
    });
  }, []);

  const deleteTicket = useCallback((id) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        dispatch({ type: 'DELETE_TICKET', payload: id });
        resolve();
      }, 500);
    });
  }, []);

  const setFilter = useCallback((filter) => dispatch({ type: 'SET_FILTER', payload: filter }), []);
  const clearFilters = useCallback(() => dispatch({ type: 'CLEAR_FILTERS' }), []);
  const toggleDark = useCallback(() => dispatch({ type: 'TOGGLE_DARK' }), []);
  const toggleSidebar = useCallback(() => dispatch({ type: 'TOGGLE_SIDEBAR' }), []);

  const filteredTickets = state.tickets.filter(t => {
    const { search, status, priority, category } = state.filters;
    if (search && !t.title.toLowerCase().includes(search.toLowerCase()) && !t.id.toLowerCase().includes(search.toLowerCase())) return false;
    if (status && t.status !== status) return false;
    if (priority && t.priority !== priority) return false;
    if (category && t.category !== category) return false;
    return true;
  });

  const stats = {
    total: state.tickets.length,
    open: state.tickets.filter(t => t.status === 'Open').length,
    inProgress: state.tickets.filter(t => t.status === 'In Progress').length,
    resolved: state.tickets.filter(t => t.status === 'Resolved' || t.status === 'Closed').length,
    pending: state.tickets.filter(t => t.status === 'Pending').length,
  };

  return (
    <TicketContext.Provider value={{ ...state, filteredTickets, stats, addTicket, updateTicket, updateStatus, addComment, deleteTicket, setFilter, clearFilters, toggleDark, toggleSidebar }}>
      {children}
    </TicketContext.Provider>
  );
}

export const useTickets = () => {
  const ctx = useContext(TicketContext);
  if (!ctx) throw new Error('useTickets must be inside TicketProvider');
  return ctx;
};
