import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import { useTickets } from '../../context/TicketContext';
import clsx from 'clsx';

export default function Layout() {
  const { darkMode } = useTickets();

  return (
    <div className={clsx('flex h-screen overflow-hidden', darkMode ? 'dark bg-gray-950' : 'bg-surface')}>
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
