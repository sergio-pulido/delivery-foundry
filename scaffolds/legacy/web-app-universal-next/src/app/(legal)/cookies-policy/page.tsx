'use client';

import { useTranslation } from 'react-i18next';

export default function CookiesPolicyPage() {
  const { t } = useTranslation();
  
  return (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          {t('footer.legal.cookiesPolicy')}
        </h1>
        <p className="text-gray-600">
          {t('footer.legal.lastUpdated')} 26/08/2025
        </p>
      </div>

      <div className="prose prose-lg max-w-none">
        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            1. What are Cookies?
          </h2>
          <p className="text-gray-700 mb-4">
            Cookies are small text files that are downloaded to your device (computer, tablet, 
            or mobile) when you visit a website. Cookies allow the website to remember your 
            actions and preferences over a period of time, so you don't have to re-enter them 
            every time you visit the website or navigate from one page to another.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            2. Types of Cookies We Use
          </h2>
          
          <h3 className="text-xl font-medium text-gray-900 mb-3">
            2.1 Technical Cookies (Necessary)
          </h3>
          <p className="text-gray-700 mb-4">
            These cookies are essential for the functioning of the Platform and cannot be 
            disabled. They include:
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li><strong>Session cookies:</strong> Keep your session active while you browse</li>
            <li><strong>Security cookies:</strong> Protect against fraudulent activities</li>
            <li><strong>Preference cookies:</strong> Remember your language and region settings</li>
            <li><strong>Performance cookies:</strong> Optimize page loading speed</li>
            <li><strong>Payment cookies:</strong> Secure payment processing for adoptions</li>
          </ul>

          <h3 className="text-xl font-medium text-gray-900 mb-3">
            2.2 Analytics Cookies
          </h3>
          <p className="text-gray-700 mb-4">
            These cookies help us understand how you use the Platform to improve it. They include:
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li><strong>Google Analytics:</strong> To analyze traffic and platform usage</li>
            <li><strong>Performance cookies:</strong> To measure loading times and errors</li>
            <li><strong>Usage cookies:</strong> To understand which features are most popular</li>
            <li><strong>Conservation impact tracking:</strong> To measure adoption effectiveness</li>
          </ul>

          <h3 className="text-xl font-medium text-gray-900 mb-3">
            2.3 Functionality Cookies
          </h3>
          <p className="text-gray-700 mb-4">
            These cookies enable advanced features and personalization:
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li><strong>Personalization cookies:</strong> Remember your preferences</li>
            <li><strong>Social sharing cookies:</strong> Allow content sharing</li>
            <li><strong>Notification cookies:</strong> Manage system notifications</li>
            <li><strong>Adoption tracking cookies:</strong> Track your forest adoptions</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            3. Third-Party Cookies
          </h2>
          <p className="text-gray-700 mb-4">
            Our Platform may use third-party services that also set cookies. These services include:
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li><strong>Google Analytics:</strong> For web traffic analysis</li>
            <li><strong>Google Fonts:</strong> For font loading</li>
            <li><strong>Map services:</strong> To display geographic locations of forests</li>
            <li><strong>Social networks:</strong> For share buttons</li>
            <li><strong>Payment processors:</strong> For secure payment processing</li>
            <li><strong>Conservation partners:</strong> For project transparency</li>
          </ul>
          <p className="text-gray-700 mb-4">
            These third parties have their own privacy and cookie policies. We recommend 
            reviewing them to understand how they use your data.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            4. Cookie Duration
          </h2>
          <p className="text-gray-700 mb-4">
            Cookies have different durations depending on their purpose:
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li><strong>Session cookies:</strong> Deleted when you close the browser</li>
            <li><strong>Persistent cookies:</strong> Remain on your device for a specified period</li>
            <li><strong>Long-term cookies:</strong> May remain for up to 2 years</li>
            <li><strong>Adoption tracking cookies:</strong> May persist for the duration of your adoption</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            5. Cookie Management
          </h2>
          
          <h3 className="text-xl font-medium text-gray-900 mb-3">
            5.1 Browser Settings
          </h3>
          <p className="text-gray-700 mb-4">
            You can manage cookies through your browser settings:
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li><strong>Chrome:</strong> Settings → Privacy and security → Cookies</li>
            <li><strong>Firefox:</strong> Options → Privacy & Security → Cookies</li>
            <li><strong>Safari:</strong> Preferences → Privacy → Cookies</li>
            <li><strong>Edge:</strong> Settings → Cookies and site permissions</li>
          </ul>

          <h3 className="text-xl font-medium text-gray-900 mb-3">
            5.2 Cookie Control Panel
          </h3>
          <p className="text-gray-700 mb-4">
            When you first visit our Platform, you will see an informative banner about 
            cookie usage with options to:
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>Accept all cookies</li>
            <li>Configure cookie preferences</li>
            <li>Reject non-essential cookies</li>
            <li>Manage conservation tracking preferences</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            6. Consequences of Disabling Cookies
          </h2>
          <p className="text-gray-700 mb-4">
            If you disable cookies, some Platform functions may not work properly:
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>You will need to log in again each time</li>
            <li>Your preferences will not be remembered</li>
            <li>Some features may not be available</li>
            <li>User experience may be less personalized</li>
            <li>Adoption tracking may be limited</li>
            <li>Payment processing may be affected</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            7. Conservation and Impact Tracking
          </h2>
          <p className="text-gray-700 mb-4">
            We use cookies to track and report on conservation impact:
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li>Monitor adoption preferences and patterns</li>
            <li>Track conservation project engagement</li>
            <li>Generate impact reports for transparency</li>
            <li>Improve forest adoption recommendations</li>
            <li>Measure platform effectiveness for conservation goals</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            8. Updates to this Policy
          </h2>
          <p className="text-gray-700 mb-4">
            We may update this Cookies Policy periodically to reflect changes in our practices 
            or for other operational, legal, or regulatory reasons. We will notify you of any 
            significant changes by email or through the Platform.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            9. Contact Information
          </h2>
          <p className="text-gray-700 mb-4">
            If you have questions about this Cookies Policy, please contact us at:
          </p>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-700">
              <strong>Mynewprojectname</strong><br />
              Email: cookies@mynewprojectname.com<br />
              Website: www.mynewprojectname.com<br />
              Address: [Your Business Address]
            </p>
          </div>
        </section>

        <section className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-4">
            10. Additional Information
          </h2>
          <p className="text-gray-700 mb-4">
            For more information about cookies and how to manage them, you can visit:
          </p>
          <ul className="list-disc pl-6 text-gray-700 mb-4">
            <li><a href="https://www.allaboutcookies.org" className="text-green-600 hover:text-green-700">All About Cookies</a></li>
            <li><a href="https://www.youronlinechoices.eu" className="text-green-600 hover:text-green-700">Your Online Choices</a></li>
            <li><a href="https://www.aboutcookies.org" className="text-green-600 hover:text-green-700">About Cookies</a></li>
          </ul>
        </section>
      </div>
    </>
  );
}
