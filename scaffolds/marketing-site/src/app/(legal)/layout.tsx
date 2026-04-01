'use client';

import Link from "next/link";
import LegalHero from "@/components/heroes/LegalHero";
import Navbar from "@/components/layout/Navbar";
import { useTranslation } from 'react-i18next';

export default function LegalLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { t } = useTranslation();
  
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Fixed Navbar */}
      <Navbar />
      
      {/* Legal Hero Section */}
      <LegalHero />
      
      {/* Main Content Area */}
      <div className="relative bg-white">
        <div className="max-w-4xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
          {/* Page Content */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8 lg:p-12">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
