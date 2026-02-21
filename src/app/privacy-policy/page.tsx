import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy - Honest Cow',
  description: 'Honest Cow privacy policy covering data collection, usage, security, and your rights.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-card">
      {/* Header */}
      <div className="bg-primary py-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white">Privacy Policy</h1>
          <p className="text-white/70 mt-2">Last updated: January 2025</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none space-y-10 text-text-secondary leading-relaxed">

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">1. Information We Collect</h2>
            <p className="mb-3">
              Honest Cow (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) collects the following
              personal information when you use our mobile application and services:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Personal Identification:</strong> Name (first and last), mobile phone number, email address.</li>
              <li><strong>Delivery Information:</strong> Residential address, delivery instructions, GPS location (for accurate delivery).</li>
              <li><strong>Payment Information:</strong> Wallet transaction history, payment method details (processed securely through third-party payment providers).</li>
              <li><strong>Usage Data:</strong> App usage patterns, subscription history, product preferences, delivery feedback.</li>
              <li><strong>Device Information:</strong> Device type, operating system, app version, unique device identifiers.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">2. How We Use Your Information</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>To process and deliver your dairy subscriptions and orders.</li>
              <li>To manage your wallet, process payments, and generate billing statements.</li>
              <li>To send delivery notifications, subscription updates, and service alerts via SMS or push notifications.</li>
              <li>To improve our products and services based on usage patterns and feedback.</li>
              <li>To personalize your app experience with relevant product recommendations.</li>
              <li>To resolve customer support queries and complaints.</li>
              <li>To comply with legal obligations and regulatory requirements.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">3. Cookies &amp; Tracking</h2>
            <p>
              Our website uses first-party cookies (such as Google Analytics cookies) and may use third-party
              cookies for analytics and service improvement purposes. These cookies help us understand how
              visitors interact with our website, track page visits, and improve user experience.
            </p>
            <p className="mt-3">
              Our mobile application uses analytics tools to track app usage patterns. This data is collected
              in aggregate form and does not personally identify individual users.
            </p>
            <p className="mt-3">
              You can control cookie preferences through your browser settings. Disabling cookies may affect
              certain website features.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">4. Data Sharing &amp; Third Parties</h2>
            <p className="mb-3 font-semibold text-text-primary">
              Honest Cow does not rent, sell, or share your personal information with third parties for their
              marketing purposes. Selling data is strictly against our policy.
            </p>
            <p className="mb-3">We may share your information only in the following circumstances:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Service Providers:</strong> With delivery partners and payment processors who assist in providing our services, bound by confidentiality agreements.</li>
              <li><strong>Legal Requirements:</strong> When required by law, court order, or government authority.</li>
              <li><strong>Fraud Prevention:</strong> To detect, prevent, or address fraud, security issues, or technical problems.</li>
              <li><strong>Aggregate Data:</strong> We may share anonymized, aggregate data (that cannot identify individuals) with partners for research and analytics.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">5. Data Security</h2>
            <p>
              We implement industry-standard physical, electronic, and managerial security measures to protect
              your personal information. These include:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Encryption of data in transit (SSL/TLS) and at rest.</li>
              <li>Access controls limiting employee access to personal data on a need-to-know basis.</li>
              <li>Regular security audits and vulnerability assessments.</li>
              <li>Secure payment processing through certified payment gateways.</li>
            </ul>
            <p className="mt-3">
              While we strive to protect your information, no method of internet transmission or electronic
              storage is 100% secure. We cannot guarantee absolute security but will notify you promptly in
              case of any data breach.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">6. Location Services</h2>
            <p>
              Our mobile application may collect background location data to improve delivery accuracy and
              service quality. This location data is used solely for:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li>Verifying delivery addresses and optimizing delivery routes.</li>
              <li>Providing real-time delivery tracking to customers.</li>
              <li>Determining service area availability.</li>
            </ul>
            <p className="mt-3">
              Location data is not shared with third parties. You can disable location services at any time
              through your device settings, though this may affect delivery accuracy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">7. Your Rights</h2>
            <p>As a user of Honest Cow services, you have the right to:</p>
            <ul className="list-disc pl-6 space-y-2 mt-3">
              <li><strong>Access:</strong> Request a copy of all personal data we hold about you.</li>
              <li><strong>Correction:</strong> Update or correct inaccurate personal information through the app or by contacting us.</li>
              <li><strong>Deletion:</strong> Request deletion of your personal data, subject to legal retention requirements.</li>
              <li><strong>Portability:</strong> Request your data in a machine-readable format.</li>
              <li><strong>Opt-out:</strong> Unsubscribe from marketing communications at any time through the app settings.</li>
            </ul>
            <p className="mt-3">
              To exercise any of these rights, contact us at <strong>hello@honestcow.in</strong> or through the
              app&apos;s support section.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">8. Data Retention</h2>
            <p>
              We retain your personal data for as long as your account is active or as needed to provide
              services. After account deletion, we may retain certain data for up to 180 days for legal and
              compliance purposes, after which it is permanently deleted.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">9. Grievance Officer</h2>
            <p>
              In accordance with the Information Technology Act, 2000 and the rules made thereunder, the
              Grievance Officer for the purpose of this Privacy Policy is:
            </p>
            <div className="bg-background rounded-xl p-6 mt-4">
              <p><strong>Name:</strong> Grievance Officer, Honest Cow</p>
              <p><strong>Email:</strong> grievance@honestcow.in</p>
              <p><strong>Response Time:</strong> Within 3 working days of receiving the complaint</p>
              <p><strong>Resolution Time:</strong> Within 30 days of receiving the complaint</p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">10. Changes to This Policy</h2>
            <p>
              We may update this Privacy Policy from time to time. Any changes will be communicated to you via
              the app and/or email. The updated policy will be effective from the date of publication on our
              website. We encourage you to review this page periodically.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">11. Contact Us</h2>
            <p>
              If you have any questions or concerns about this Privacy Policy or our data practices, please
              contact us at:
            </p>
            <div className="bg-background rounded-xl p-6 mt-4">
              <p><strong>Email:</strong> hello@honestcow.in</p>
              <p><strong>Phone:</strong> +91 98765 43210</p>
              <p><strong>Address:</strong> Honest Cow Dairy Farm, Village Sundarpura, Jaipur, Rajasthan 302012</p>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
