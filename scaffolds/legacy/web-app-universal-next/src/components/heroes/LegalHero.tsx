'use client';

import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  ShieldCheckIcon, 
  DocumentTextIcon, 
  ComputerDesktopIcon,
  ArrowRightIcon,
  HeartIcon
} from '@heroicons/react/24/outline';

export default function LegalHero() {
  const { t } = useTranslation();
  const pathname = usePathname();

  const isActive = (path: string) => {
    return pathname === path;
  };

  const legalDocuments = [
    {
      id: 'privacy-policy',
      title: t('footer.legal.privacyPolicy'),
      description: t('footer.legal.hero.privacyDescription'),
      icon: ShieldCheckIcon,
      href: '/privacy-policy',
      color: 'from-blue-500 to-blue-600',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      textColor: 'text-blue-700'
    },
    {
      id: 'terms-and-conditions',
      title: t('footer.legal.termsAndConditions'),
      description: t('footer.legal.hero.termsDescription'),
      icon: DocumentTextIcon,
      href: '/terms-and-conditions',
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200',
      textColor: 'text-green-700'
    },
    {
      id: 'cookies-policy',
      title: t('footer.legal.cookiesPolicy'),
      description: t('footer.legal.hero.cookiesDescription'),
      icon: ComputerDesktopIcon,
      href: '/cookies-policy',
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200',
      textColor: 'text-purple-700'
    }
  ];

  return (
    <div className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-white to-green-50">
      {/* Background Pattern */}
      <div className="absolute inset-0">
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='0.1'%3E%3Cpath d='M30 30c0-11.046-8.954-20-20-20s-20 8.954-20 20 8.954 20 20 20 20-8.954 20-20zm0 0c0 11.046 8.954 20 20 20s20-8.954 20-20-8.954-20-20-20-20 8.954-20 20z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
          }}
        ></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-green-200/30 rounded-full blur-xl"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-200/30 rounded-full blur-xl"></div>
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-purple-200/30 rounded-full blur-lg"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="text-center mb-12">
          {/* Badge */}
          <div className="inline-flex items-center px-4 py-2 bg-green-100 text-green-700 rounded-full text-sm font-medium mb-6">
            <HeartIcon className="w-4 h-4 mr-2" />
            {t('footer.legal.hero.badge')}
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight mb-6">
            {t('footer.legal.hero.title')}
          </h1>

          {/* Description */}
          <p className="text-xl lg:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto leading-relaxed">
            {t('footer.legal.hero.description')}
          </p>
        </div>

        {/* Legal Documents Tabs */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {legalDocuments.map((document) => {
            const IconComponent = document.icon;
            const isCurrentActive = isActive(document.href);
            
            return (
              <Link
                key={document.id}
                href={document.href}
                className={`
                  group relative overflow-hidden rounded-2xl p-8 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-2xl
                  ${isCurrentActive 
                    ? `${document.bgColor} ${document.borderColor} border-2 shadow-lg` 
                    : 'bg-white border border-gray-200 hover:border-gray-300 shadow-md'
                  }
                `}
              >
                {/* Background Gradient */}
                <div className={`
                  absolute inset-0 bg-gradient-to-br ${document.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300
                `}></div>

                {/* Icon */}
                <div className={`
                  relative w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-300
                  ${isCurrentActive 
                    ? `${document.bgColor} ${document.textColor}` 
                    : 'bg-gray-100 text-gray-600 group-hover:bg-gray-200'
                  }
                `}>
                  <IconComponent className="w-8 h-8" />
                </div>

                {/* Content */}
                <div className="relative">
                  <h3 className={`
                    text-xl font-bold mb-3 transition-colors duration-300
                    ${isCurrentActive ? document.textColor : 'text-gray-900 group-hover:text-gray-700'}
                  `}>
                    {document.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {document.description}
                  </p>

                  {/* Arrow Icon */}
                  <div className={`
                    inline-flex items-center text-sm font-medium transition-all duration-300
                    ${isCurrentActive ? document.textColor : 'text-gray-500 group-hover:text-gray-700'}
                  `}>
                    {t('footer.legal.hero.readMore')}
                    <ArrowRightIcon className="w-4 h-4 ml-2 transform group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </div>

                {/* Active Indicator */}
                {isCurrentActive && (
                  <div className={`
                    absolute top-4 right-4 w-3 h-3 rounded-full ${document.bgColor.replace('bg-', 'bg-').replace('-50', '-500')}
                  `}></div>
                )}
              </Link>
            );
          })}
        </div>

        {/* Additional Info */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              {t('footer.legal.hero.rightsTitle')}
            </h3>
            <p className="text-gray-600 leading-relaxed">
              {t('footer.legal.hero.rightsDescription')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
