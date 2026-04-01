'use client';

import Link from 'next/link';
import { 
  HomeIcon, 
  UserGroupIcon, 
  DocumentTextIcon, 
  CurrencyDollarIcon, 
  ChartPieIcon, 
  DocumentDuplicateIcon,
  CalculatorIcon,
  ArrowTrendingUpIcon
} from '@heroicons/react/24/outline';
import { cn } from '@/lib/utils';

type NavItem = {
  name: string;
  href: string;
  icon: React.ForwardRefExoticComponent<React.SVGProps<SVGSVGElement>>;
};

const navigation: NavItem[] = [
  { name: 'Dashboard', href: '/', icon: HomeIcon },
  { name: 'Clients', href: '/clients', icon: UserGroupIcon },
  { name: 'Contracts', href: '/contracts', icon: DocumentDuplicateIcon },
  { name: 'Payroll', href: '/payroll', icon: CurrencyDollarIcon },
  { name: 'Taxes', href: '/taxes', icon: CalculatorIcon },
  { name: 'Cash Flow', href: '/cash-flow', icon: ArrowTrendingUpIcon },
  { name: 'Financials', href: '/financials', icon: ChartPieIcon },
  { name: 'Reports', href: '/reports', icon: DocumentTextIcon },
];

export default function Sidebar({ className, pathname }: { className?: string; pathname: string }) {
  return (
    <div className={cn("flex flex-col h-full bg-white border-r border-gray-200", className)}>
      <div className="px-4 py-6">
        <h2 className="text-2xl font-bold text-primary">ConsultPro</h2>
      </div>
      <nav className="flex-1 px-2 pb-4 space-y-1">
        {navigation.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                isActive
                  ? 'bg-primary text-white'
                  : 'text-gray-600 hover:bg-gray-100',
                'group flex items-center px-3 py-2 text-sm font-medium rounded-md'
              )}
            >
              <item.icon
                className={cn(
                  isActive ? 'text-white' : 'text-gray-400 group-hover:text-gray-500',
                  'mr-3 h-5 w-5 flex-shrink-0'
                )}
                aria-hidden="true"
              />
              {item.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
} 