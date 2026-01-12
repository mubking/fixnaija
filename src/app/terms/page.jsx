export const metadata = {
  title: "Terms & Conditions | FixNaija",
  description:
    "Read FixNaija Terms and Conditions. By using FixNaija, you agree to our service terms, policies, and guidelines.",
};

export default function TermsPage() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-10 text-gray-800">
      <h1 className="text-3xl font-bold mb-2">Terms and Conditions</h1>
      <p className="text-sm text-gray-500 mb-8">
        Last updated: {new Date().toLocaleDateString()}
      </p>

      <section className="space-y-6">
        <p>
          Welcome to <strong>FixNaija</strong>. By accessing or using our website
          or services, you agree to be bound by these Terms and Conditions. If
          you do not agree, please do not use FixNaija.
        </p>

        <div>
          <h2 className="text-xl font-semibold mb-2">1. About FixNaija</h2>
          <p>
            FixNaija is a digital platform that connects customers with
            independent service providers for repairs, maintenance, and other
            professional services. FixNaija does not directly provide services.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">2. Eligibility</h2>
          <p>
            To use FixNaija, you must be at least 18 years old and capable of
            entering a legally binding agreement under Nigerian law.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">3. User Accounts</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>You are responsible for maintaining your account security.</li>
            <li>All information provided must be accurate and current.</li>
            <li>You are responsible for all activities on your account.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">4. Service Providers</h2>
          <p>
            Service providers on FixNaija are independent contractors and not
            employees or agents of FixNaija. We do not guarantee service quality
            or outcomes.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">5. Payments</h2>
          <p>
            Payments are made through FixNaija’s approved payment channels.
            Service fees may apply and will be disclosed before payment.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">
            6. Cancellations & Refunds
          </h2>
          <p>
            Refunds and cancellations depend on the service type and provider.
            FixNaija is not responsible for services already completed.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">7. User Conduct</h2>
          <ul className="list-disc list-inside space-y-1">
            <li>No fraudulent or illegal activity.</li>
            <li>No harassment or abuse of other users.</li>
            <li>No attempts to bypass FixNaija payments.</li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">8. Reviews</h2>
          <p>
            Reviews must be honest and based on real experiences. FixNaija
            reserves the right to remove inappropriate content.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">
            9. Limitation of Liability
          </h2>
          <p>
            FixNaija is not liable for damages, losses, or disputes arising from
            services provided by independent service providers.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">10. Governing Law</h2>
          <p>
            These Terms are governed by the laws of the Federal Republic of
            Nigeria.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold mb-2">11. Contact</h2>
          <p>
            For questions, contact us at{" "}
            <a
              href="mailto:adeshinamubarak6@gmai.com"
              className="text-blue-600 underline"
            >
              support@fixnaija.com
            </a>
          </p>
        </div>
      </section>
    </main>
  );
}
