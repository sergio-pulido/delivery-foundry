'use client';

import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { 
  HeartIcon,
  EyeIcon,
  ShieldCheckIcon,
  SparklesIcon,
  GlobeAltIcon,
  ArrowRightIcon,
  StarIcon,
  UserIcon,
  BuildingOfficeIcon,
  DocumentTextIcon,
  RocketLaunchIcon,
  LightBulbIcon,
  CogIcon,
  AcademicCapIcon
} from '@heroicons/react/24/outline';

export default function AboutHero() {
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
    { icon: UserIcon, delay: 0, position: 'top-20 left-20' },
    { icon: BuildingOfficeIcon, delay: 0.5, position: 'top-32 right-32' },
    { icon: ShieldCheckIcon, delay: 1, position: 'bottom-32 left-32' },
    { icon: DocumentTextIcon, delay: 1.5, position: 'bottom-20 right-20' },
    { icon: RocketLaunchIcon, delay: 2, position: 'top-1/2 left-1/4' },
    { icon: SparklesIcon, delay: 2.5, position: 'top-1/2 right-1/4' },
    { icon: LightBulbIcon, delay: 3, position: 'top-1/3 right-1/3' },
    { icon: AcademicCapIcon, delay: 3.5, position: 'bottom-1/3 left-1/3' },
  ];

  const values = [
    { icon: HeartIcon, label: t('about.hero.values.quality'), color: 'text-azure' },
    { icon: EyeIcon, label: t('about.hero.values.transparency'), color: 'text-slate' },
    { icon: ShieldCheckIcon, label: t('about.hero.values.reliability'), color: 'text-azure' },
    { icon: SparklesIcon, label: t('about.hero.values.innovation'), color: 'text-slate' },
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
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-charcoal/10 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '2s' }} />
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
              <StarIcon className="w-4 h-4 mr-2" />
              {t('about.hero.badge')}
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl lg:text-6xl font-bold leading-tight mb-6">
              {t('about.hero.title')}
            </h1>

            {/* Description */}
            <p className="text-xl lg:text-2xl text-silver mb-8 leading-relaxed">
              {t('about.hero.subtitle')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#mission"
                className="group inline-flex items-center justify-center px-8 py-4 bg-gradient-azure text-white font-semibold rounded-xl transition-all duration-300 hover:shadow-azure-hover hover:-translate-y-1"
              >
                {t('about.hero.cta.primary')}
                <ArrowRightIcon className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-transparent border-2 border-silver text-silver hover:border-azure hover:text-azure font-semibold rounded-xl transition-all duration-300 hover:-translate-y-1"
              >
                {t('about.hero.cta.secondary')}
              </a>
            </div>
          </motion.div>

          {/* Right Column - Visual Elements */}
          <motion.div variants={fadeInUp} className="relative">
            {/* Main Card */}
            <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 shadow-2xl">
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-azure rounded-full flex items-center justify-center">
                <GlobeAltIcon className="w-4 h-4 text-white" />
              </div>
              
              <div className="space-y-6">
                {/* Values Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {values.map((value, index) => (
                    <motion.div
                      key={index}
                      className="bg-white/10 rounded-2xl p-4 border border-white/20"
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                    >
                      <div className={`w-10 h-10 ${value.color} bg-azure/10 rounded-xl flex items-center justify-center mb-3`}>
                        <value.icon className="w-5 h-5" />
                      </div>
                      <p className="text-white text-sm font-semibold">{value.label}</p>
                    </motion.div>
                  ))}
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/20">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{t('about.hero.stats.projects')}</div>
                    <div className="text-xs text-silver">{t('about.hero.stats.projectsLabel')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{t('about.hero.stats.experience')}</div>
                    <div className="text-xs text-silver">{t('about.hero.stats.experienceLabel')}</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">{t('about.hero.stats.satisfaction')}</div>
                    <div className="text-xs text-silver">{t('about.hero.stats.satisfactionLabel')}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Elements */}
            <div className="absolute -top-8 -left-8 w-16 h-16 bg-azure/20 rounded-full blur-lg"></div>
            <div className="absolute -bottom-8 -right-8 w-20 h-20 bg-slate/20 rounded-full blur-lg"></div>
            
            {/* Additional Floating Cards */}
            <motion.div
              className="absolute -top-4 -right-4 bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, duration: 0.6 }}
            >
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-azure rounded-full animate-pulse"></div>
                <span className="text-white text-xs">{t('about.hero.status.active')}</span>
              </div>
            </motion.div>

            <motion.div
              className="absolute -bottom-4 -left-4 bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1.2, duration: 0.6 }}
            >
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-success rounded-full"></div>
                <span className="text-white text-xs">{t('about.hero.status.trusted')}</span>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg className="w-full h-16 text-white" viewBox="0 0 1200 120" preserveAspectRatio="none">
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
