import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { TicketProvider, useTickets } from './context/TicketContext';
import Layout from './components/layout/Layout';
import { TicketCardSkeleton } from './components/common/Skeleton';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const TicketsPage = lazy(() => import('./pages/TicketsPage'));
const CreateTicket = lazy(() => import('./pages/CreateTicket'));
const TicketDetail = lazy(() => import('./pages/TicketDetail'));
const Analytics = lazy(() => import('./pages/Analytics'));

function PageLoader() {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
      {Array.from({ length: 6 }).map((_, i) => <TicketCardSkeleton key={i} />)}
    </div>
  );
}

function AppInner() {
  const { darkMode } = useTickets();
  return (
    <div className={darkMode ? 'dark' : ''}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Suspense fallback={<PageLoader />}><Dashboard /></Suspense>} />
            <Route path="tickets" element={<Suspense fallback={<PageLoader />}><TicketsPage /></Suspense>} />
            <Route path="tickets/:id" element={<Suspense fallback={<PageLoader />}><TicketDetail /></Suspense>} />
            <Route path="create" element={<Suspense fallback={<PageLoader />}><CreateTicket /></Suspense>} />
            <Route path="analytics" element={<Suspense fallback={<PageLoader />}><Analytics /></Suspense>} />
          </Route>
        </Routes>
      </BrowserRouter>
      <ToastContainer
        position="bottom-right"
        toastStyle={{ borderRadius: 12, fontSize: 13, fontFamily: '"DM Sans", sans-serif' }}
      />
    </div>
  );
}

export default function App() {
  return (
    <TicketProvider>
      <AppInner />
    </TicketProvider>
  );
}
