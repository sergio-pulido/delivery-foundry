'use client';

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import ContactHero from '@/components/heroes/ContactHero';
import { 
  EnvelopeIcon, 
  PhoneIcon, 
  MapPinIcon, 
  ClockIcon,
  ChatBubbleLeftRightIcon,
  ShieldCheckIcon,
  GlobeAltIcon,
  CheckCircleIcon,
  DocumentTextIcon,
  InformationCircleIcon
} from '@heroicons/react/24/outline';

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactPage() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = t('contact.form.validation.nameRequired');
    }
    
    if (!formData.email.trim()) {
      newErrors.email = t('contact.form.validation.emailRequired');
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = t('contact.form.validation.emailInvalid');
    }
    
    if (!formData.subject) {
      newErrors.subject = t('contact.form.validation.subjectRequired');
    }
    
    if (!formData.message.trim()) {
      newErrors.message = t('contact.form.validation.messageRequired');
    } else if (formData.message.trim().length < 20) {
      newErrors.message = t('contact.form.validation.messageTooShort');
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setLoading(true);
    
    // Simulate form submission
    setTimeout(() => {
      setSuccess(true);
      setLoading(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name as keyof FormData]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const contactInfo = [
    {
      icon: EnvelopeIcon,
      title: t('contact.contactInfo.email.title'),
      description: t('contact.contactInfo.email.description'),
      value: t('contact.contactInfo.email.value'),
      href: 'mailto:hello@yourcompany.com',
      color: 'text-azure'
    },
    {
      icon: PhoneIcon,
      title: t('contact.contactInfo.phone.title'),
      description: t('contact.contactInfo.phone.description'),
      value: t('contact.contactInfo.phone.value'),
      href: 'tel:+15551234567',
      color: 'text-azure'
    },
    {
      icon: MapPinIcon,
      title: t('contact.contactInfo.location.title'),
      description: t('contact.contactInfo.location.description'),
      value: t('contact.contactInfo.location.value'),
      href: 'https://maps.google.com',
      color: 'text-slate'
    },
    {
      icon: ClockIcon,
      title: t('contact.contactInfo.hours.title'),
      description: t('contact.contactInfo.hours.description'),
      value: t('contact.contactInfo.hours.value'),
      color: 'text-slate'
    }
  ];

  const quickLinks = [
    {
      icon: ChatBubbleLeftRightIcon,
      title: t('contact.quickLinks.faq.title'),
      description: t('contact.quickLinks.faq.description'),
      href: '/faqs',
      color: 'bg-azure/10 text-azure'
    },
    {
      icon: DocumentTextIcon,
      title: t('contact.quickLinks.privacy.title'),
      description: t('contact.quickLinks.privacy.description'),
      href: '/privacy-policy',
      color: 'bg-slate/10 text-slate'
    },
    {
      icon: GlobeAltIcon,
      title: t('contact.quickLinks.about.title'),
      description: t('contact.quickLinks.about.description'),
      href: '/about',
      color: 'bg-charcoal/10 text-charcoal'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      <ContactHero />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Form */}
          <div className="lg:col-span-2" id="contact-form">
            <div className="bg-gradient-card rounded-2xl shadow-soft border border-slate/20 p-8 lg:p-12">
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-charcoal mb-4">
                  {t('contact.form.title')}
                </h2>
                <p className="text-lg text-slate leading-relaxed">
                  {t('contact.form.subtitle')}
                </p>
              </div>
              
              {success ? (
                <div className="bg-success/10 border border-success/20 rounded-xl p-8 text-center">
                  <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircleIcon className="w-8 h-8 text-success" />
                  </div>
                  <h3 className="text-xl font-semibold text-charcoal mb-2">
                    {t('contact.success.title')}
                  </h3>
                  <p className="text-slate mb-6">
                    {t('contact.success.description')}
                  </p>
                  <button
                    onClick={() => setSuccess(false)}
                    className="px-6 py-3 bg-gradient-azure text-white rounded-lg hover:shadow-azure-hover hover:-translate-y-1 transition-all duration-300 font-semibold"
                  >
                    {t('contact.success.sendAnother')}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-charcoal mb-2">
                        {t('contact.form.fullName')} *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-azure focus:border-azure transition-colors bg-white ${
                          errors.name ? 'border-error' : 'border-slate/30'
                        }`}
                        placeholder={t('contact.form.enterFullName')}
                      />
                      {errors.name && (
                        <p className="mt-1 text-sm text-error">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-charcoal mb-2">
                        {t('contact.form.emailAddress')} *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-azure focus:border-azure transition-colors bg-white ${
                          errors.email ? 'border-error' : 'border-slate/30'
                        }`}
                        placeholder={t('contact.form.enterEmail')}
                      />
                      {errors.email && (
                        <p className="mt-1 text-sm text-error">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="subject" className="block text-sm font-semibold text-charcoal mb-2">
                      {t('contact.form.subject')} *
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-azure focus:border-azure transition-colors bg-white ${
                        errors.subject ? 'border-error' : 'border-slate/30'
                      }`}
                    >
                      <option value="">{t('contact.form.selectSubject')}</option>
                      <option value="general">{t('contact.form.subjects.general')}</option>
                      <option value="question">{t('contact.form.subjects.question')}</option>
                      <option value="feedback">{t('contact.form.subjects.feedback')}</option>
                      <option value="support">{t('contact.form.subjects.support')}</option>
                      <option value="partnership">{t('contact.form.subjects.partnership')}</option>
                      <option value="other">{t('contact.form.subjects.other')}</option>
                    </select>
                    {errors.subject && (
                      <p className="mt-1 text-sm text-error">{errors.subject}</p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-charcoal mb-2">
                      {t('contact.form.message')} *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-azure focus:border-azure transition-colors resize-none bg-white ${
                        errors.message ? 'border-error' : 'border-slate/30'
                      }`}
                      placeholder={t('contact.form.tellUsHow')}
                    />
                    {errors.message && (
                      <p className="mt-1 text-sm text-error">{errors.message}</p>
                    )}
                    <p className="mt-1 text-sm text-slate">
                      {formData.message.length}/1000 {t('contact.form.characters')}
                    </p>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-8 py-4 bg-gradient-azure text-white rounded-lg hover:shadow-azure-hover hover:-translate-y-1 transition-all duration-300 font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
                  >
                    {loading ? (
                      <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        {t('contact.form.sendingMessage')}
                      </>
                    ) : (
                      t('contact.form.sendMessage')
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Contact Information & Quick Links */}
          <div className="space-y-8">
            {/* Contact Information */}
            <div className="bg-gradient-card rounded-2xl shadow-soft border border-slate/20 p-6">
              <h3 className="text-xl font-bold text-charcoal mb-6">
                {t('contact.contactInfo.title')}
              </h3>
              
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className={`flex-shrink-0 w-10 h-10 ${item.color} bg-azure/10 rounded-lg flex items-center justify-center`}>
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-charcoal">{item.title}</p>
                      <p className="text-sm text-slate mb-1">{item.description}</p>
                      <a
                        href={item.href}
                        className={`text-sm hover:underline ${item.color}`}
                      >
                        {item.value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-gradient-card rounded-2xl shadow-soft border border-slate/20 p-6">
              <h3 className="text-xl font-bold text-charcoal mb-6">
                {t('contact.quickLinks.title')}
              </h3>
              
              <div className="space-y-4">
                {quickLinks.map((link, index) => (
                  <a
                    key={index}
                    href={link.href}
                    className="flex items-center space-x-4 p-4 rounded-lg hover:bg-slate/5 transition-colors"
                  >
                    <div className={`flex-shrink-0 w-10 h-10 ${link.color} rounded-lg flex items-center justify-center`}>
                      <link.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-charcoal">{link.title}</p>
                      <p className="text-sm text-slate">{link.description}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Response Time */}
            <div className="bg-gradient-azure rounded-2xl p-6 text-white">
              <h3 className="text-xl font-bold mb-4">
                {t('contact.response.title')}
              </h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <ClockIcon className="w-5 h-5" />
                  <div>
                    <p className="text-sm font-semibold">{t('contact.response.quick.title')}</p>
                    <p className="text-xs text-white/80">{t('contact.response.quick.description')}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <ShieldCheckIcon className="w-5 h-5" />
                  <div>
                    <p className="text-sm font-semibold">{t('contact.response.secure.title')}</p>
                    <p className="text-xs text-white/80">{t('contact.response.secure.description')}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <InformationCircleIcon className="w-5 h-5" />
                  <div>
                    <p className="text-sm font-semibold">{t('contact.response.helpful.title')}</p>
                    <p className="text-xs text-white/80">{t('contact.response.helpful.description')}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
