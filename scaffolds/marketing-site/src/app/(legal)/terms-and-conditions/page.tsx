'use client';

import { useTranslation } from 'react-i18next';

export default function TermsAndConditionsPage() {
  const { t } = useTranslation();
  
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {t('footer.legal.termsAndConditions')}
        </h1>
        <p className="text-gray-600">
          {t('footer.legal.lastUpdated')} 26/08/2025
        </p>
      </div>

      <div className="prose prose-lg max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('footer.legal.terms.section1.title')}
          </h2>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section1.paragraph1')}
          </p>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section1.paragraph2')}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('footer.legal.terms.section2.title')}
          </h2>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section2.paragraph1')}
          </p>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section2.paragraph2')}
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>{t('footer.legal.terms.section2.services.item1')}</li>
            <li>{t('footer.legal.terms.section2.services.item2')}</li>
            <li>{t('footer.legal.terms.section2.services.item3')}</li>
            <li>{t('footer.legal.terms.section2.services.item4')}</li>
            <li>{t('footer.legal.terms.section2.services.item5')}</li>
            <li>{t('footer.legal.terms.section2.services.item6')}</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('footer.legal.terms.section3.title')}
          </h2>
          <h3 className="text-xl font-medium text-gray-900 mb-3">
            {t('footer.legal.terms.section3.subsection1.title')}
          </h3>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section3.subsection1.paragraph')}
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>{t('footer.legal.terms.section3.subsection1.requirements.item1')}</li>
            <li>{t('footer.legal.terms.section3.subsection1.requirements.item2')}</li>
            <li>{t('footer.legal.terms.section3.subsection1.requirements.item3')}</li>
            <li>{t('footer.legal.terms.section3.subsection1.requirements.item4')}</li>
            <li>{t('footer.legal.terms.section3.subsection1.requirements.item5')}</li>
          </ul>

          <h3 className="text-xl font-medium text-gray-900 mb-3">
            {t('footer.legal.terms.section3.subsection2.title')}
          </h3>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section3.subsection2.paragraph')}
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>{t('footer.legal.terms.section3.subsection2.responsibilities.item1')}</li>
            <li>{t('footer.legal.terms.section3.subsection2.responsibilities.item2')}</li>
            <li>{t('footer.legal.terms.section3.subsection2.responsibilities.item3')}</li>
            <li>{t('footer.legal.terms.section3.subsection2.responsibilities.item4')}</li>
            <li>{t('footer.legal.terms.section3.subsection2.responsibilities.item5')}</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('footer.legal.terms.section4.title')}
          </h2>
          <h3 className="text-xl font-medium text-gray-900 mb-3">
            {t('footer.legal.terms.section4.subsection1.title')}
          </h3>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section4.subsection1.paragraph')}
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>{t('footer.legal.terms.section4.subsection1.process.item1')}</li>
            <li>{t('footer.legal.terms.section4.subsection1.process.item2')}</li>
            <li>{t('footer.legal.terms.section4.subsection1.process.item3')}</li>
            <li>{t('footer.legal.terms.section4.subsection1.process.item4')}</li>
            <li>{t('footer.legal.terms.section4.subsection1.process.item5')}</li>
          </ul>

          <h3 className="text-xl font-medium text-gray-900 mb-3">
            {t('footer.legal.terms.section4.subsection2.title')}
          </h3>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section4.subsection2.paragraph')}
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>{t('footer.legal.terms.section4.subsection2.terms.item1')}</li>
            <li>{t('footer.legal.terms.section4.subsection2.terms.item2')}</li>
            <li>{t('footer.legal.terms.section4.subsection2.terms.item3')}</li>
            <li>{t('footer.legal.terms.section4.subsection2.terms.item4')}</li>
            <li>{t('footer.legal.terms.section4.subsection2.terms.item5')}</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('footer.legal.terms.section5.title')}
          </h2>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section5.paragraph')}
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>{t('footer.legal.terms.section5.prohibited.item1')}</li>
            <li>{t('footer.legal.terms.section5.prohibited.item2')}</li>
            <li>{t('footer.legal.terms.section5.prohibited.item3')}</li>
            <li>{t('footer.legal.terms.section5.prohibited.item4')}</li>
            <li>{t('footer.legal.terms.section5.prohibited.item5')}</li>
            <li>{t('footer.legal.terms.section5.prohibited.item6')}</li>
            <li>{t('footer.legal.terms.section5.prohibited.item7')}</li>
            <li>{t('footer.legal.terms.section5.prohibited.item8')}</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('footer.legal.terms.section6.title')}
          </h2>
          <h3 className="text-xl font-medium text-gray-900 mb-3">
            {t('footer.legal.terms.section6.subsection1.title')}
          </h3>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section6.subsection1.paragraph')}
          </p>

          <h3 className="text-xl font-medium text-gray-900 mb-3">
            {t('footer.legal.terms.section6.subsection2.title')}
          </h3>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section6.subsection2.paragraph')}
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>{t('footer.legal.terms.section6.subsection2.responsibilities.item1')}</li>
            <li>{t('footer.legal.terms.section6.subsection2.responsibilities.item2')}</li>
            <li>{t('footer.legal.terms.section6.subsection2.responsibilities.item3')}</li>
            <li>{t('footer.legal.terms.section6.subsection2.responsibilities.item4')}</li>
            <li>{t('footer.legal.terms.section6.subsection2.responsibilities.item5')}</li>
            <li>{t('footer.legal.terms.section6.subsection2.responsibilities.item6')}</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('footer.legal.terms.section7.title')}
          </h2>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section7.paragraph1')}
          </p>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section7.paragraph2')}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('footer.legal.terms.section8.title')}
          </h2>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section8.paragraph1')}{' '}
            <a href="/privacy-policy" className="text-green-600 hover:text-green-700">
              {t('footer.legal.privacyPolicy')}
            </a>{' '}
            {t('footer.legal.terms.section8.paragraph2')}
          </p>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section8.paragraph3')}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('footer.legal.terms.section9.title')}
          </h2>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section9.paragraph1')}
          </p>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section9.paragraph2')}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('footer.legal.terms.section10.title')}
          </h2>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section10.paragraph1')}
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>{t('footer.legal.terms.section10.services.item1')}</li>
            <li>{t('footer.legal.terms.section10.services.item2')}</li>
            <li>{t('footer.legal.terms.section10.services.item3')}</li>
            <li>{t('footer.legal.terms.section10.services.item4')}</li>
            <li>{t('footer.legal.terms.section10.services.item5')}</li>
          </ul>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section10.paragraph2')}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('footer.legal.terms.section11.title')}
          </h2>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section11.paragraph1')}
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>{t('footer.legal.terms.section11.limitations.item1')}</li>
            <li>{t('footer.legal.terms.section11.limitations.item2')}</li>
            <li>{t('footer.legal.terms.section11.limitations.item3')}</li>
            <li>{t('footer.legal.terms.section11.limitations.item4')}</li>
            <li>{t('footer.legal.terms.section11.limitations.item5')}</li>
            <li>{t('footer.legal.terms.section11.limitations.item6')}</li>
          </ul>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section11.paragraph2')}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('footer.legal.terms.section12.title')}
          </h2>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section12.paragraph')}
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>{t('footer.legal.terms.section12.claims.item1')}</li>
            <li>{t('footer.legal.terms.section12.claims.item2')}</li>
            <li>{t('footer.legal.terms.section12.claims.item3')}</li>
            <li>{t('footer.legal.terms.section12.claims.item4')}</li>
            <li>{t('footer.legal.terms.section12.claims.item5')}</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('footer.legal.terms.section13.title')}
          </h2>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section13.paragraph1')}
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>{t('footer.legal.terms.section13.reasons.item1')}</li>
            <li>{t('footer.legal.terms.section13.reasons.item2')}</li>
            <li>{t('footer.legal.terms.section13.reasons.item3')}</li>
            <li>{t('footer.legal.terms.section13.reasons.item4')}</li>
            <li>{t('footer.legal.terms.section13.reasons.item5')}</li>
          </ul>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section13.paragraph2')}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('footer.legal.terms.section14.title')}
          </h2>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section14.paragraph')}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('footer.legal.terms.section15.title')}
          </h2>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section15.paragraph1')}
          </p>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section15.paragraph2')}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('footer.legal.terms.section16.title')}
          </h2>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section16.paragraph1')}
          </p>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section16.paragraph2')}
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            {t('footer.legal.terms.section17.title')}
          </h2>
          <p className="text-gray-700 mb-4">
            {t('footer.legal.terms.section17.paragraph')}
          </p>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-700">
              <strong>{t('footer.legal.terms.section17.contact.company')}</strong><br />
              {t('footer.legal.terms.section17.contact.email')}<br />
              {t('footer.legal.terms.section17.contact.website')}<br />
              {t('footer.legal.terms.section17.contact.address')}
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
