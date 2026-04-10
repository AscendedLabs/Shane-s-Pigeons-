export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Privacy Policy</h1>
      <div className="space-y-6 text-gray-700">
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">1. Data We Collect</h2>
          <p>When you submit an enquiry or contact form, we collect your name, email address, and message content. This data is used solely to respond to your enquiry.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">2. How We Use Your Data</h2>
          <p>Your data is used only to respond to your request and, with your consent, to send relevant updates about available birds. We do not sell or share your data with third parties.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">3. Cookies</h2>
          <p>This site uses minimal cookies required for basic functionality. No third-party tracking or advertising cookies are used.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">4. Data Retention</h2>
          <p>Enquiry data is retained for up to 12 months after your last contact, unless you request earlier deletion.</p>
        </section>
        <section>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">5. Contact</h2>
          <p>For any privacy-related requests, please contact us via the <a href="/contact" className="text-blue-600 hover:underline">contact page</a>.</p>
        </section>
      </div>
    </div>
  );
}
