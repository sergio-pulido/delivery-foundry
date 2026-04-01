'use client';

import { useTranslation } from 'react-i18next';

export default function PrivacyPolicyPage() {
  const { t } = useTranslation();
  
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {t('footer.legal.privacyPolicy')}
        </h1>
        <p className="text-gray-600">
          {t('footer.legal.lastUpdated')} 26/08/2025
        </p>
      </div>

      <div className="prose prose-lg max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            1. General Information
          </h2>
          <p className="text-gray-700 mb-4">
            Mynewprojectname ("we", "our", "the Platform") is a forest adoption and conservation 
            platform that connects individuals and organizations with real forest conservation 
            and reforestation projects worldwide.
          </p>
          <p className="text-gray-700 mb-4">
            This Privacy Policy describes how we collect, use, store, and protect your personal 
            information when you use our platform.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            2. Information We Collect
          </h2>
          <h3 className="text-xl font-medium text-gray-900 mb-3">
            2.1 Information you provide directly
          </h3>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>Registration information (name, email, organization)</li>
            <li>User profile and preferences</li>
            <li>Content you post (comments, reviews, feedback)</li>
            <li>Payment information for forest adoptions</li>
            <li>Communication preferences</li>
            <li>Contact information for support</li>
          </ul>

          <h3 className="text-xl font-medium text-gray-900 mb-3">
            2.2 Information we collect automatically
          </h3>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>Device information (browser, operating system, IP address)</li>
            <li>Usage data (pages visited, session duration, interactions)</li>
            <li>Cookies and similar technologies</li>
            <li>Location information (if you permit)</li>
            <li>Conservation impact preferences</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            3. How We Use Your Information
          </h2>
          <p className="text-gray-700 mb-4">
            We use your information to:
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>Manage your account and provide platform services</li>
            <li>Process forest adoptions and payments</li>
            <li>Generate adoption certificates and documentation</li>
            <li>Track and report conservation impact</li>
            <li>Improve and personalize your experience</li>
            <li>Send service-related communications</li>
            <li>Ensure security and prevent fraudulent activities</li>
            <li>Comply with legal and regulatory obligations</li>
            <li>Provide transparency reports on conservation efforts</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            4. Information Sharing
          </h2>
          <p className="text-gray-700 mb-4">
            We do not sell, rent, or share your personal information with third parties, except:
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>With your explicit consent</li>
            <li>With other platform users (according to privacy settings)</li>
            <li>With service providers who help us operate the platform</li>
            <li>With conservation partners for project transparency</li>
            <li>When required by law or to protect legal rights</li>
            <li>In case of merger, acquisition, or asset sale</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            5. Data Security
          </h2>
          <p className="text-gray-700 mb-4">
            We implement appropriate technical and organizational security measures to protect 
            your personal information against unauthorized access, alteration, disclosure, or destruction.
          </p>
          <p className="text-gray-700 mb-4">
            However, no security system is completely secure, and we cannot guarantee the absolute 
            security of information transmitted over the Internet.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            6. Your Rights
          </h2>
          <p className="text-gray-700 mb-4">
            You have the right to:
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>Access your personal information</li>
            <li>Rectify inaccurate or incomplete information</li>
            <li>Delete your personal information</li>
            <li>Limit the processing of your data</li>
            <li>Data portability</li>
            <li>Object to processing</li>
            <li>Withdraw consent at any time</li>
            <li>Request information about conservation impact</li>
          </ul>
          <p className="text-gray-700 mb-4">
            To exercise these rights, contact us through the means indicated at the end of this policy.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            7. Data Retention
          </h2>
          <p className="text-gray-700 mb-4">
            We retain your personal information only for as long as necessary to fulfill the 
            purposes described in this policy, or as required by law.
          </p>
          <p className="text-gray-700 mb-4">
            When we no longer need your information, we will securely delete it or anonymize 
            it for statistical purposes. Conservation impact data may be retained for transparency 
            and reporting purposes.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            8. Cookies and Similar Technologies
          </h2>
          <p className="text-gray-700 mb-4">
            We use cookies and similar technologies to:
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>Remember your preferences and settings</li>
            <li>Analyze platform usage</li>
            <li>Improve functionality and user experience</li>
            <li>Ensure platform security</li>
            <li>Track conservation preferences</li>
          </ul>
          <p className="text-gray-700 mb-4">
            You can manage your cookie preferences through your browser settings.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            9. Minors
          </h2>
          <p className="text-gray-700 mb-4">
            Our platform is not directed to children under 18 years of age. We do not knowingly 
            collect personal information from minors. If you are a parent or guardian and believe 
            your child has provided personal information, please contact us.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            10. International Transfers
          </h2>
          <p className="text-gray-700 mb-4">
            Your information may be transferred to and processed in countries other than your own. 
            We ensure that such transfers comply with applicable data protection laws and implement 
            appropriate safeguards to protect your information.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            11. Changes to this Policy
          </h2>
          <p className="text-gray-700 mb-4">
            We may update this Privacy Policy periodically. We will notify you of any significant 
            changes by email or through the platform.
          </p>
          <p className="text-gray-700 mb-4">
            We recommend reviewing this policy regularly to stay informed about how we protect 
            your information.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            12. Contact Information
          </h2>
          <p className="text-gray-700 mb-4">
            If you have questions about this Privacy Policy or about the processing of your 
            personal data, please contact us at:
          </p>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-700">
              <strong>Mynewprojectname</strong><br />
              Email: privacy@mynewprojectname.com<br />
              Website: www.mynewprojectname.com<br />
              Address: Barcelona, Spain
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            13. Data Protection Authority
          </h2>
          <p className="text-gray-700 mb-4">
            If you believe that the processing of your personal data is not carried out in 
            accordance with the law, you have the right to lodge a complaint with your local 
            data protection authority.
          </p>
        </section>
      </div>
    </>
  );
}
