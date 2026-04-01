'use client';

import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import AboutHero from '@/components/heroes/AboutHero';
import { 
  HeartIcon,
  EyeIcon,
  ShieldCheckIcon,
  SparklesIcon,
  GlobeAltIcon,
  UsersIcon,
  UserIcon,
  BuildingOfficeIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  RocketLaunchIcon,
  CogIcon,
  DocumentTextIcon,
  AcademicCapIcon,
  BriefcaseIcon,
  StarIcon,
  UserGroupIcon,
  ClockIcon,
  LightBulbIcon,
  ChartBarIcon,
  CpuChipIcon,
  PaintBrushIcon
} from '@heroicons/react/24/outline';

export default function AboutPage() {
  const { t } = useTranslation();

  const coreValues = [
    {
      icon: HeartIcon,
      title: t('about.values.quality.title'),
      description: t('about.values.quality.description'),
      color: 'text-azure'
    },
    {
      icon: EyeIcon,
      title: t('about.values.transparency.title'),
      description: t('about.values.transparency.description'),
      color: 'text-charcoal'
    },
    {
      icon: ShieldCheckIcon,
      title: t('about.values.reliability.title'),
      description: t('about.values.reliability.description'),
      color: 'text-slate'
    },
    {
      icon: SparklesIcon,
      title: t('about.values.innovation.title'),
      description: t('about.values.innovation.description'),
      color: 'text-azure'
    }
  ];

  const offerings = [
    {
      icon: UserIcon,
      title: t('about.offerings.consultation.title'),
      description: t('about.offerings.consultation.description'),
      features: [
        t('about.offerings.consultation.features.strategy'),
        t('about.offerings.consultation.features.planning'),
        t('about.offerings.consultation.features.analysis')
      ],
      color: 'bg-azure/10 text-azure'
    },
    {
      icon: BuildingOfficeIcon,
      title: t('about.offerings.implementation.title'),
      description: t('about.offerings.implementation.description'),
      features: [
        t('about.offerings.implementation.features.delivery'),
        t('about.offerings.implementation.features.management'),
        t('about.offerings.implementation.features.quality')
      ],
      color: 'bg-slate/10 text-slate'
    },
    {
      icon: UserGroupIcon,
      title: t('about.offerings.support.title'),
      description: t('about.offerings.support.description'),
      features: [
        t('about.offerings.support.features.ongoing'),
        t('about.offerings.support.features.maintenance'),
        t('about.offerings.support.features.training')
      ],
      color: 'bg-charcoal/10 text-charcoal'
    },
    {
      icon: AcademicCapIcon,
      title: t('about.offerings.training.title'),
      description: t('about.offerings.training.description'),
      features: [
        t('about.offerings.training.features.knowledge'),
        t('about.offerings.training.features.skills'),
        t('about.offerings.training.features.certification')
      ],
      color: 'bg-azure/10 text-azure'
    }
  ];

  const process = [
    {
      icon: RocketLaunchIcon,
      title: t('about.process.discovery.title'),
      description: t('about.process.discovery.description'),
      duration: t('about.process.discovery.duration'),
      color: 'bg-azure/10 text-azure'
    },
    {
      icon: DocumentTextIcon,
      title: t('about.process.planning.title'),
      description: t('about.process.planning.description'),
      duration: t('about.process.planning.duration'),
      color: 'bg-slate/10 text-slate'
    },
    {
      icon: CogIcon,
      title: t('about.process.implementation.title'),
      description: t('about.process.implementation.description'),
      duration: t('about.process.implementation.duration'),
      color: 'bg-charcoal/10 text-charcoal'
    },
    {
      icon: CheckCircleIcon,
      title: t('about.process.delivery.title'),
      description: t('about.process.delivery.description'),
      duration: t('about.process.delivery.duration'),
      color: 'bg-azure/10 text-azure'
    },
    {
      icon: StarIcon,
      title: t('about.process.support.title'),
      description: t('about.process.support.description'),
      duration: t('about.process.support.duration'),
      color: 'bg-slate/10 text-slate'
    }
  ];

  const expertise = [
    {
      category: t('about.expertise.strategy.title'),
      areas: [t('about.expertise.strategy.areas.planning'), t('about.expertise.strategy.areas.analysis'), t('about.expertise.strategy.areas.optimization')],
      icon: DocumentTextIcon
    },
    {
      category: t('about.expertise.operations.title'),
      areas: [t('about.expertise.operations.areas.efficiency'), t('about.expertise.operations.areas.processes'), t('about.expertise.operations.areas.quality')],
      icon: CogIcon
    },
    {
      category: t('about.expertise.technology.title'),
      areas: [t('about.expertise.technology.areas.solutions'), t('about.expertise.technology.areas.integration'), t('about.expertise.technology.areas.support')],
      icon: CpuChipIcon
    },
    {
      category: t('about.expertise.creative.title'),
      areas: [t('about.expertise.creative.areas.design'), t('about.expertise.creative.areas.innovation'), t('about.expertise.creative.areas.expression')],
      icon: PaintBrushIcon
    }
  ];

  const successStories = [
    {
      title: t('about.successStories.improvement.title'),
      description: t('about.successStories.improvement.description'),
      metrics: [t('about.successStories.improvement.metrics.efficiency'), t('about.successStories.improvement.metrics.cost')],
      color: 'bg-azure/10 text-azure'
    },
    {
      title: t('about.successStories.growth.title'),
      description: t('about.successStories.growth.description'),
      metrics: [t('about.successStories.growth.metrics.performance'), t('about.successStories.growth.metrics.satisfaction')],
      color: 'bg-slate/10 text-slate'
    },
    {
      title: t('about.successStories.transformation.title'),
      description: t('about.successStories.transformation.description'),
      metrics: [t('about.successStories.transformation.metrics.results'), t('about.successStories.transformation.metrics.success')],
      color: 'bg-charcoal/10 text-charcoal'
    }
  ];

  const collaborationModels = [
    {
      icon: BriefcaseIcon,
      title: t('about.collaboration.project.title'),
      description: t('about.collaboration.project.description'),
      color: 'bg-azure/10 text-azure'
    },
    {
      icon: ClockIcon,
      title: t('about.collaboration.ongoing.title'),
      description: t('about.collaboration.ongoing.description'),
      color: 'bg-slate/10 text-slate'
    },
    {
      icon: UserGroupIcon,
      title: t('about.collaboration.partnership.title'),
      description: t('about.collaboration.partnership.description'),
      color: 'bg-charcoal/10 text-charcoal'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <AboutHero />

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        
        {/* Mission Section */}
        <section id="mission" className="mb-20">
          <div className="bg-gradient-card rounded-2xl shadow-soft border border-slate/20 p-8 lg:p-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6">
                {t('about.mission.title')}
              </h2>
              <p className="text-xl text-slate max-w-4xl mx-auto leading-relaxed">
                {t('about.mission.description')}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {coreValues.map((value, index) => {
                const IconComponent = value.icon;
                return (
                  <div key={index} className="text-center">
                    <div className={`w-16 h-16 ${value.color} bg-azure/10 rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                      <IconComponent className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-semibold text-charcoal mb-2">{value.title}</h3>
                    <p className="text-sm text-slate leading-relaxed">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Offerings Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6">
              {t('about.offerings.title')}
            </h2>
            <p className="text-xl text-slate max-w-3xl mx-auto leading-relaxed">
              {t('about.offerings.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {offerings.map((offering, index) => {
              const IconComponent = offering.icon;
              return (
                <div key={index} className="bg-gradient-card rounded-2xl shadow-soft border border-slate/20 p-8">
                  <div className={`w-16 h-16 ${offering.color} rounded-2xl flex items-center justify-center mb-6`}>
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-charcoal mb-4">{offering.title}</h3>
                  <p className="text-slate mb-6 leading-relaxed">{offering.description}</p>
                  <ul className="space-y-2">
                    {offering.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center gap-3 text-sm text-slate">
                        <CheckCircleIcon className="w-4 h-4 text-azure flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* Process Section */}
        <section className="mb-20">
          <div className="bg-gradient-azure rounded-2xl p-8 lg:p-12 text-white">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                {t('about.process.title')}
              </h2>
              <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
                {t('about.process.subtitle')}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
              {process.map((step, index) => {
                const IconComponent = step.icon;
                return (
                  <div key={index} className="text-center">
                    <div className={`w-16 h-16 ${step.color} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                      <IconComponent className="w-8 h-8" />
                    </div>
                    <div className="text-xs font-medium text-white/60 mb-2">{step.duration}</div>
                    <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                    <p className="text-sm text-white/80 leading-relaxed">{step.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Expertise Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6">
              {t('about.expertise.title')}
            </h2>
            <p className="text-xl text-slate max-w-3xl mx-auto leading-relaxed">
              {t('about.expertise.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
            {expertise.map((area, index) => {
              const IconComponent = area.icon;
              return (
                <div key={index} className="bg-gradient-card rounded-2xl shadow-soft border border-slate/20 p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-azure/10 text-azure rounded-xl flex items-center justify-center">
                      <IconComponent className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-semibold text-charcoal">{area.category}</h3>
                  </div>
                  <div className="space-y-2">
                    {area.areas.map((expertiseArea, areaIndex) => (
                      <div key={areaIndex} className="text-sm text-slate bg-slate/5 rounded-lg px-3 py-2">
                        {expertiseArea}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Success Stories Section */}
        <section className="mb-20">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6">
              {t('about.successStories.title')}
            </h2>
            <p className="text-xl text-slate max-w-3xl mx-auto leading-relaxed">
              {t('about.successStories.subtitle')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {successStories.map((story, index) => (
              <div key={index} className="bg-gradient-card rounded-2xl shadow-soft border border-slate/20 p-8">
                <div className={`inline-flex items-center gap-2 px-3 py-1 ${story.color} rounded-full text-xs font-medium mb-4`}>
                  <StarIcon className="w-3 h-3" />
                  {t('about.successStories.badge')}
                </div>
                <h3 className="text-lg font-semibold text-charcoal mb-3">{story.title}</h3>
                <p className="text-slate mb-4 leading-relaxed">{story.description}</p>
                <div className="space-y-2">
                  {story.metrics.map((metric, metricIndex) => (
                    <div key={metricIndex} className="flex items-center gap-2 text-sm">
                      <CheckCircleIcon className="w-4 h-4 text-azure flex-shrink-0" />
                      <span className="text-charcoal font-medium">{metric}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Collaboration Models Section */}
        <section className="mb-20">
          <div className="bg-gradient-card rounded-2xl shadow-soft border border-slate/20 p-8 lg:p-12">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-charcoal mb-6">
                {t('about.collaboration.title')}
              </h2>
              <p className="text-xl text-slate max-w-3xl mx-auto leading-relaxed">
                {t('about.collaboration.subtitle')}
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {collaborationModels.map((model, index) => {
                const IconComponent = model.icon;
                return (
                  <div key={index} className="text-center">
                    <div className={`w-16 h-16 ${model.color} rounded-2xl flex items-center justify-center mx-auto mb-6`}>
                      <IconComponent className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-semibold text-charcoal mb-3">{model.title}</h3>
                    <p className="text-slate leading-relaxed">{model.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center">
          <div className="bg-gradient-azure rounded-2xl p-8 lg:p-12 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t('about.cta.title')}
            </h2>
            <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto leading-relaxed">
              {t('about.cta.description')}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-white text-azure rounded-lg hover:shadow-lg hover:-translate-y-1 transition-all duration-300 font-semibold"
              >
                {t('about.cta.primary')}
              </Link>
              <Link
                href="/blog"
                className="px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-azure transition-all duration-300 font-semibold"
              >
                {t('about.cta.secondary')}
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
