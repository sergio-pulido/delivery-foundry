'use client';

import { useTranslation } from 'react-i18next';
import Link from 'next/link';
import Pricing from '@/components/home/Pricing';
import { 
  CheckIcon,
  XMarkIcon,
  QuestionMarkCircleIcon,
  StarIcon,
  ShieldCheckIcon,
  ClockIcon,
  UserGroupIcon,
  CogIcon,
  ChartBarIcon,
  GlobeAltIcon,
  PhoneIcon,
  EnvelopeIcon,
  ArrowRightIcon,
  SparklesIcon,
  RocketLaunchIcon,
  BuildingOfficeIcon
} from '@heroicons/react/24/outline';

export default function PricingPage() {
  const { t } = useTranslation();

  const faqs = [
    {
      question: "What's included in the free trial?",
      answer: "Our 14-day free trial includes full access to all features of the Professional plan. No credit card required to start your trial."
    },
    {
      question: "Can I change plans anytime?",
      answer: "Yes, you can upgrade or downgrade your plan at any time. Changes take effect immediately, and we'll prorate any billing adjustments."
    },
    {
      question: "Is there a setup fee?",
      answer: "No setup fees for any of our plans. You only pay the advertised monthly price with no hidden costs or surprise charges."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards, PayPal, and bank transfers for annual plans. All payments are processed securely."
    },
    {
      question: "Do you offer refunds?",
      answer: "Yes, we offer a 30-day money-back guarantee. If you're not satisfied, contact us within 30 days for a full refund."
    },
    {
      question: "Is there a contract or commitment?",
      answer: "No long-term contracts required. All plans are month-to-month, and you can cancel anytime with no penalties."
    }
  ];

  const features = [
    {
      name: "Projects",
      starter: "Up to 5",
      professional: "Up to 25",
      enterprise: "Unlimited"
    },
    {
      name: "Storage",
      starter: "1GB",
      professional: "10GB",
      enterprise: "100GB"
    },
    {
      name: "Team Members",
      starter: "1",
      professional: "Up to 10",
      enterprise: "Unlimited"
    },
    {
      name: "Analytics",
      starter: "Basic",
      professional: "Advanced",
      enterprise: "Enterprise"
    },
    {
      name: "Support",
      starter: "Email",
      professional: "Priority",
      enterprise: "24/7 Phone"
    },
    {
      name: "Integrations",
      starter: "Basic",
      professional: "Advanced",
      enterprise: "All"
    },
    {
      name: "Custom Branding",
      starter: false,
      professional: true,
      enterprise: true
    },
    {
      name: "API Access",
      starter: false,
      professional: true,
      enterprise: true
    },
    {
      name: "Dedicated Account Manager",
      starter: false,
      professional: false,
      enterprise: true
    },
    {
      name: "Custom Development",
      starter: false,
      professional: false,
      enterprise: true
    }
  ];

  const benefits = [
    {
      icon: ShieldCheckIcon,
      title: "Secure & Reliable",
      description: "Enterprise-grade security with 99.9% uptime guarantee and regular backups."
    },
    {
      icon: ClockIcon,
      title: "Quick Setup",
      description: "Get started in minutes with our intuitive setup process and guided onboarding."
    },
    {
      icon: UserGroupIcon,
      title: "Team Collaboration",
      description: "Built-in tools for team communication, file sharing, and project management."
    },
    {
      icon: CogIcon,
      title: "Easy Integration",
      description: "Connect with your favorite tools and services through our extensive API."
    },
    {
      icon: ChartBarIcon,
      title: "Advanced Analytics",
      description: "Comprehensive insights and reporting to help you make data-driven decisions."
    },
    {
      icon: GlobeAltIcon,
      title: "Global Support",
      description: "24/7 customer support available in multiple languages and time zones."
    }
  ];

  const enterpriseFeatures = [
    {
      icon: BuildingOfficeIcon,
      title: "Custom Solutions",
      description: "Tailored features and integrations built specifically for your organization."
    },
    {
      icon: PhoneIcon,
      title: "Dedicated Support",
      description: "Direct access to senior support engineers and account managers."
    },
    {
      icon: SparklesIcon,
      title: "Advanced Security",
      description: "Enhanced security features including SSO, advanced permissions, and compliance tools."
    },
    {
      icon: RocketLaunchIcon,
      title: "Priority Development",
      description: "Feature requests and custom development prioritized for enterprise customers."
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-50 to-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Choose the plan that's right for you. All plans include a 14-day free trial with no credit card required.
          </p>
          <div className="flex flex-wrap justify-center items-center gap-6 text-sm text-gray-500">
            <span className="flex items-center gap-2">
              <CheckIcon className="w-4 h-4 text-green-500" />
              14-day free trial
            </span>
            <span className="flex items-center gap-2">
              <CheckIcon className="w-4 h-4 text-green-500" />
              No credit card required
            </span>
            <span className="flex items-center gap-2">
              <CheckIcon className="w-4 h-4 text-green-500" />
              Cancel anytime
            </span>
            <span className="flex items-center gap-2">
              <CheckIcon className="w-4 h-4 text-green-500" />
              30-day money back
            </span>
          </div>
        </div>
      </section>

      {/* Main Pricing Section */}
      <Pricing />

      {/* Feature Comparison Table */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Compare Plans
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              See exactly what's included in each plan to make the best choice for your needs.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900">Features</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Starter</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Professional</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900">Enterprise</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {features.map((feature, index) => (
                    <tr key={index} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {feature.name}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {typeof feature.starter === 'boolean' ? (
                          feature.starter ? (
                            <CheckIcon className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <XMarkIcon className="w-5 h-5 text-gray-400 mx-auto" />
                          )
                        ) : (
                          <span className="text-sm text-gray-900">{feature.starter}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {typeof feature.professional === 'boolean' ? (
                          feature.professional ? (
                            <CheckIcon className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <XMarkIcon className="w-5 h-5 text-gray-400 mx-auto" />
                          )
                        ) : (
                          <span className="text-sm text-gray-900">{feature.professional}</span>
                        )}
                      </td>
                      <td className="px-6 py-4 text-center">
                        {typeof feature.enterprise === 'boolean' ? (
                          feature.enterprise ? (
                            <CheckIcon className="w-5 h-5 text-green-500 mx-auto" />
                          ) : (
                            <XMarkIcon className="w-5 h-5 text-gray-400 mx-auto" />
                          )
                        ) : (
                          <span className="text-sm text-gray-900">{feature.enterprise}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Why Choose Our Platform?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Built with modern technology and designed for teams that demand excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => {
              const IconComponent = benefit.icon;
              return (
                <div key={index} className="text-center p-6">
                  <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Enterprise Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Enterprise Solutions
            </h2>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              For large organizations with complex needs, we offer custom enterprise solutions with dedicated support and advanced features.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            {enterpriseFeatures.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <IconComponent className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>
                  <p className="text-blue-100 leading-relaxed">{feature.description}</p>
                </div>
              );
            })}
          </div>

          <div className="text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-lg hover:shadow-lg hover:-translate-y-1 transition-all duration-300 font-semibold"
            >
              Contact Sales Team
              <ArrowRightIcon className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Frequently Asked Questions
            </h2>
            <p className="text-xl text-gray-600">
              Get answers to common questions about our pricing and plans.
            </p>
          </div>

          <div className="space-y-8">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <QuestionMarkCircleIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-3">{faq.question}</h3>
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-12 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust our platform. Start your free trial today and see the difference.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="px-8 py-4 bg-white text-blue-600 rounded-lg hover:shadow-lg hover:-translate-y-1 transition-all duration-300 font-semibold"
              >
                Start Free Trial
              </Link>
              <Link
                href="/contact"
                className="px-8 py-4 border-2 border-white text-white rounded-lg hover:bg-white hover:text-blue-600 transition-all duration-300 font-semibold"
              >
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
