import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Service Policy - Honest Cow',
  description: 'Honest Cow service policy covering subscriptions, billing, delivery, returns, refunds, and cancellation.',
};

export default function ServicePolicyPage() {
  return (
    <div className="min-h-screen bg-card">
      {/* Header */}
      <div className="bg-primary py-16">
        <div className="max-w-4xl mx-auto px-6 lg:px-8">
          <h1 className="text-3xl md:text-4xl font-bold text-white">Service Policy</h1>
          <p className="text-white/70 mt-2">Last updated: January 2025</p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-12">
        <div className="prose prose-lg max-w-none space-y-10 text-text-secondary leading-relaxed">

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">1. Overview</h2>
            <p>
              Honest Cow (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) operates a dairy delivery platform that
              provides farm-fresh, organic dairy products to consumers through our mobile application. By using our
              services, you agree to these terms and conditions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">2. Subscription &amp; Billing</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Subscriptions are managed exclusively through the Honest Cow mobile application.</li>
              <li>Billing is wallet-based with a prepaid system. You must maintain a sufficient wallet balance to receive deliveries.</li>
              <li>Billing cycles are 15 days. Bills are generated twice a month (1st and 16th of each month).</li>
              <li>The minimum wallet balance required for continued service is equivalent to 3 days of your subscription value.</li>
              <li>Auto-debit occurs from your wallet upon successful delivery of products.</li>
              <li>You can top up your wallet via UPI, net banking, or cash payment to our delivery partner.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">3. Delivery Terms</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Standard delivery window is before 7:00 AM every day, including weekends and public holidays.</li>
              <li>Evening deliveries (where available) are made between 4:00 PM and 6:00 PM.</li>
              <li>Delivery modifications (pause, skip, quantity change) must be made before 8:00 PM on the previous day.</li>
              <li>In case of unforeseen circumstances (natural disasters, government restrictions, etc.), deliveries may be delayed or suspended. We will notify you via the app.</li>
              <li>Delivery is available only within our serviceable areas. Check the app for current coverage.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">4. Returns &amp; Refunds</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Milk products:</strong> Returns accepted on the same day of delivery. The product must be unopened and in its original packaging.</li>
              <li><strong>Other dairy products (paneer, ghee, curd, buttermilk):</strong> Returns accepted within 48 hours of delivery. Products must be unopened, sealed, and in original condition.</li>
              <li>Refunds for returned products are processed within 24-48 hours and credited to your Honest Cow wallet.</li>
              <li>Bank account refunds (for wallet balance withdrawal) take 5-7 working days.</li>
              <li>Quality complaints must be reported within 12 hours of delivery through the app, along with photographic evidence.</li>
              <li>In case of verified quality issues, a full refund or replacement will be provided at no additional cost.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">5. Cancellation Policy</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>You can cancel or pause your subscription at any time through the Honest Cow app.</li>
              <li>There are no cancellation fees or penalties.</li>
              <li>Upon cancellation, your remaining wallet balance is fully refundable.</li>
              <li>Wallet balance refunds to bank accounts are processed within 5-7 working days from the cancellation request.</li>
              <li>Cancellation of a specific day&apos;s delivery must be done before 8:00 PM on the previous day.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">6. Product Quality Guarantee</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>All milk products are sourced from our own heritage breed cows (Gir, Sahiwal, Red Sindhi) fed on organic, herbal diets.</li>
              <li>Every batch is tested daily for fat content, adulteration, and bacterial count before dispatch.</li>
              <li>We guarantee zero preservatives, hormones, antibiotics, or artificial additives in all our products.</li>
              <li>Milk is delivered at chilled temperature (4°C) in food-grade, sealed packaging.</li>
              <li>Storage instructions: Refrigerate immediately upon delivery. Consume within 24 hours for best quality.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">7. Liability &amp; Disclaimers</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Honest Cow shall not be liable for any delay or failure in delivery due to force majeure events.</li>
              <li>Product quality is guaranteed at the time of delivery. We are not responsible for spoilage due to improper storage by the customer.</li>
              <li>Nutritional information and health claims are based on general characteristics of our products and may vary slightly between batches.</li>
              <li>We reserve the right to modify pricing, product availability, and service areas with reasonable notice to subscribers.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">8. Dispute Resolution</h2>
            <p>
              For any disputes or grievances, please contact us at <strong>hello@honestcow.in</strong> or
              call <strong>+91 98765 43210</strong>. We aim to resolve all disputes within 7 working days.
              All disputes shall be subject to the jurisdiction of courts in Jaipur, Rajasthan.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-text-primary mb-4">9. Modifications</h2>
            <p>
              Honest Cow reserves the right to modify this Service Policy at any time. Changes will be communicated
              via the app and will take effect 7 days after notification. Continued use of our services after
              modifications constitutes acceptance of the updated terms.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}
