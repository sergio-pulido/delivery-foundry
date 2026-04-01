'use client';

import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { 
  QuestionMarkCircleIcon, 
  MagnifyingGlassIcon,
  ChatBubbleLeftRightIcon,
  ShieldCheckIcon,
  UserIcon,
  BuildingOfficeIcon,
  CogIcon,
  DocumentTextIcon,
  LightBulbIcon,
  ClockIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

export default function FaqsHero() {
  const { t } = useTranslation();

  const fadeInUp = {
    initial: { opacity: 0, y: 30 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const floatingIcons = [
    { icon: LightBulbIcon, delay: 0, position: 'top-20 left-20' },
    { icon: CheckCircleIcon, delay: 0.5, position: 'top-32 right-32' },
    { icon: ClockIcon, delay: 1, position: 'bottom-32 left-32' },
    { icon: DocumentTextIcon, delay: 1.5, position: 'bottom-20 right-20' },
    { icon: UserIcon, delay: 2, position: 'top-1/2 left-10' },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-hero">
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(185, 192, 200, 0.3) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }} />
        </div>

        {/* Floating Icons */}
        {floatingIcons.map((item, index) => (
          <motion.div
            key={index}
            className={`absolute ${item.position} text-azure/20`}
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: item.delay, duration: 0.8 }}
          >
            <item.icon className="w-12 h-12" />
          </motion.div>
        ))}

        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-azure/10 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-slate/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
        <motion.div
          variants={staggerContainer}
          initial="initial"
          animate="animate"
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        >
          {/* Left Column - Content */}
          <motion.div variants={fadeInUp} className="text-white">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 bg-azure/10 border border-azure/20 rounded-full text-azure text-sm font-medium backdrop-blur-sm mb-6">
              <QuestionMarkCircleIcon className="w-4 h-4 mr-2" />
              {t('faqs.hero.badge')}
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              {t('faqs.hero.title')}
            </h1>

            {/* Description */}
            <p className="text-xl lg:text-2xl text-silver mb-8 leading-relaxed">
              {t('faqs.hero.description')}
            </p>

            {/* Search Bar */}
            <div className="relative mb-8">
              <div className="relative">
                <input
                  type="text"
                  placeholder={t('faqs.hero.searchPlaceholder')}
                  className="w-full px-6 py-4 pl-12 text-lg bg-white/95 backdrop-blur-sm border-0 rounded-2xl shadow-lg focus:ring-4 focus:ring-azure/30 focus:outline-none text-charcoal"
                  aria-label={t('faqs.hero.searchPlaceholder')}
                />
                <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 w-6 h-6 text-gray-400" />
                <button 
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 px-6 py-2 bg-azure text-white rounded-xl hover:bg-azure/90 transition-colors font-semibold"
                  aria-label={t('faqs.hero.searchButton')}
                >
                  {t('faqs.hero.searchButton')}
                </button>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="flex flex-wrap gap-6 text-sm text-silver">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-azure rounded-full"></div>
                <span>{t('faqs.hero.stats.categories')}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-azure rounded-full"></div>
                <span>{t('faqs.hero.stats.expertAnswers')}</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-azure rounded-full"></div>
                <span>{t('faqs.hero.stats.updatedRegularly')}</span>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Visual Elements */}
          <motion.div variants={fadeInUp} className="relative">
            {/* Main Card */}
            <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 shadow-2xl">
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-azure rounded-full flex items-center justify-center">
                <QuestionMarkCircleIcon className="w-4 h-4 text-white" />
              </div>
              
              <div className="space-y-6">
                {/* FAQ Preview Items */}
                <div className="space-y-4">
                  <div className="bg-white/20 rounded-2xl p-4 hover:bg-white/30 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-white font-semibold text-sm">{t('faqs.hero.preview.general')}</h3>
                      <div className="w-2 h-2 bg-azure rounded-full"></div>
                    </div>
                    <p className="text-white/80 text-xs">{t('faqs.hero.preview.generalDesc')}</p>
                  </div>

                  <div className="bg-white/20 rounded-2xl p-4 hover:bg-white/30 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-white font-semibold text-sm">{t('faqs.hero.preview.process')}</h3>
                      <div className="w-2 h-2 bg-azure rounded-full"></div>
                    </div>
                    <p className="text-white/80 text-xs">{t('faqs.hero.preview.processDesc')}</p>
                  </div>

                  <div className="bg-white/20 rounded-2xl p-4 hover:bg-white/30 transition-colors cursor-pointer">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-white font-semibold text-sm">{t('faqs.hero.preview.support')}</h3>
                      <div className="w-2 h-2 bg-azure rounded-full"></div>
                    </div>
                    <p className="text-white/80 text-xs">{t('faqs.hero.preview.supportDesc')}</p>
                  </div>
                </div>

                {/* Category Pills */}
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-azure/20 text-azure text-xs rounded-full hover:bg-azure/30 transition-colors cursor-pointer">
                    {t('faqs.hero.categories.general')}
                  </span>
                  <span className="px-3 py-1 bg-azure/20 text-azure text-xs rounded-full hover:bg-azure/30 transition-colors cursor-pointer">
                    {t('faqs.hero.categories.process')}
                  </span>
                  <span className="px-3 py-1 bg-azure/20 text-azure text-xs rounded-full hover:bg-azure/30 transition-colors cursor-pointer">
                    {t('faqs.hero.categories.support')}
                  </span>
                  <span className="px-3 py-1 bg-azure/20 text-azure text-xs rounded-full hover:bg-azure/30 transition-colors cursor-pointer">
                    {t('faqs.hero.categories.quality')}
                  </span>
                </div>
              </div>

              {/* Help Indicator */}
              <div className="mt-6 flex items-center justify-between text-xs text-white/60">
                <span>{t('faqs.hero.helpText')}</span>
                <button className="text-azure hover:text-azure/80 transition-colors font-medium">
                  {t('faqs.hero.contactUs')}
                </button>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-8 -left-8 w-16 h-16 bg-azure/20 rounded-full blur-lg"></div>
            <div className="absolute -bottom-8 -right-8 w-20 h-20 bg-slate/20 rounded-full blur-lg"></div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg className="w-full h-16 text-white" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M0,0V46.29c47.79,22.2,103.59,32.17,158,28,70.36-5.37,136.33-33.31,206.8-37.5C438.64,32.43,512.34,53.67,583,72.05c69.27,18,138.3,24.88,209.4,13.08,36.15-6,69.85-17.84,104.45-29.34C989.49,25,1113-14.29,1200,52.47V0Z"
            opacity=".25"
            fill="currentColor"
          ></path>
          <path
            d="M0,0V15.81C13,36.92,27.64,56.86,47.69,72.05,99.41,111.27,165,111,224.58,91.58c31.15-10.15,60.09-26.07,89.67-39.8,40.92-19,84.73-46,130.83-49.67,36.26-2.85,70.9,9.42,98.6,31.56,31.77,25.39,62.32,62,103.63,73,40.44,10.79,81.35-6.69,119.13-24.28s75.16-39,116.92-43.05c59.73-5.85,113.28,22.88,168.9,38.84,30.2,8.66,59,6.17,87.09-7.5,22.43-10.89,48-26.93,60.65-49.24V0Z"
            opacity=".5"
            fill="currentColor"
          ></path>
          <path
            d="M0,0V5.63C149.93,59,314.09,71.32,475.83,42.57c43-7.64,84.23-20.12,127.61-26.46,59-8.63,112.48,12.24,165.56,35.4C827.93,77.22,886,95.24,951.2,90c86.53-7,172.46-45.71,248.8-84.81V0Z"
            fill="currentColor"
          ></path>
        </svg>
      </div>
    </section>
  );
}
