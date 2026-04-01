'use client';

import { ReactNode } from 'react';
import WebNavbar from './Navbar';
import WebFooter from './Footer';

interface LayoutWrapperProps {
  children: ReactNode;
}

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <WebNavbar />
      <main className="flex-1 pt-16">
        {children}
      </main>
      <WebFooter />
    </div>
  );
}
