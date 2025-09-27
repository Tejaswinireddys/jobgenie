import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import {
  DocumentTextIcon,
  ScaleIcon,
  ShieldCheckIcon,
} from '@heroicons/react/24/outline';

export default function TermsOfService() {
  return (
    <Layout
      title="Terms of Service - JobGenie"
      description="JobGenie's Terms of Service. Please read these terms carefully before using our AI-powered job search platform."
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-purple-50 pt-16 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <DocumentTextIcon className="w-16 h-16 text-primary-600 mx-auto mb-6" />
            <h1 className="heading-1 text-gray-900 mb-6">
              Terms of Service
            </h1>
            <p className="body-large text-gray-600">
              Last updated: January 1, 2024
            </p>
          </motion.div>
        </div>
      </section>

      {/* Terms Content */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="prose prose-lg max-w-none"
          >
            <div className="space-y-8">
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Agreement to Terms</h2>
                <p className="text-gray-700 leading-relaxed">
                  By accessing and using JobGenie ("Service"), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by the above, please do not use this service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Description of Service</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  JobGenie is an AI-powered job search platform that provides:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>Automated job matching using artificial intelligence</li>
                  <li>Resume optimization and ATS scanning capabilities</li>
                  <li>Automated job application submissions</li>
                  <li>Interview preparation and career coaching tools</li>
                  <li>Analytics and tracking for job search performance</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. User Account and Registration</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  To access certain features of the Service, you must register for an account. When you register for an account, you must provide information that is accurate, complete, and current at all times.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  You are responsible for safeguarding the password and for any activities that occur under your account. You agree not to disclose your password to any third party and to notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. User Content and Data</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  You retain ownership of all content you provide to JobGenie, including resumes, cover letters, and personal information. By using our Service, you grant us a limited license to:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Process and analyze your data to provide job matching services</li>
                  <li>Generate customized application materials on your behalf</li>
                  <li>Store your information securely for service delivery</li>
                  <li>Use anonymized, aggregated data to improve our services</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  We will never share your personal information with third parties without your explicit consent, except as required by law or as outlined in our Privacy Policy.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Automated Services</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  JobGenie may automatically submit job applications on your behalf based on your preferences and profile. By using this feature, you acknowledge that:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>Applications are submitted in your name and on your behalf</li>
                  <li>You are responsible for the accuracy of information in applications</li>
                  <li>You can review, modify, or disable automated applications at any time</li>
                  <li>We make reasonable efforts to ensure application accuracy but cannot guarantee perfection</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Payment Terms</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  JobGenie offers both free and paid subscription plans. For paid plans:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Payments are processed securely through third-party payment providers</li>
                  <li>Subscriptions automatically renew unless cancelled</li>
                  <li>You can cancel your subscription at any time from your account settings</li>
                  <li>Refunds are provided according to our refund policy within 30 days of purchase</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  We reserve the right to change our pricing with 30 days notice to existing subscribers.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Prohibited Uses</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  You may not use JobGenie for any unlawful purpose or to solicit others to perform unlawful acts. Specifically, you agree not to:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>Provide false or misleading information in your profile or applications</li>
                  <li>Use the service to spam employers or submit irrelevant applications</li>
                  <li>Attempt to circumvent security measures or access unauthorized areas</li>
                  <li>Interfere with or disrupt the service or servers connected to the service</li>
                  <li>Use automated tools to access the service except as provided by JobGenie</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. Intellectual Property</h2>
                <p className="text-gray-700 leading-relaxed">
                  The Service and its original content, features, and functionality are and will remain the exclusive property of JobGenie and its licensors. The Service is protected by copyright, trademark, and other laws. Our trademarks and trade dress may not be used in connection with any product or service without our prior written consent.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Disclaimer of Warranties</h2>
                <p className="text-gray-700 leading-relaxed">
                  JobGenie provides the service on an "as is" and "as available" basis. We make no warranties, expressed or implied, and hereby disclaim all other warranties including, without limitation, implied warranties of merchantability, fitness for a particular purpose, or non-infringement of intellectual property or other violation of rights.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Limitation of Liability</h2>
                <p className="text-gray-700 leading-relaxed">
                  In no event shall JobGenie, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, punitive, consequential, or special damages, including lost profits, arising from your use of the service, even if we have been advised of the possibility of such damages.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Termination</h2>
                <p className="text-gray-700 leading-relaxed">
                  We may terminate or suspend your account and bar access to the Service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever, including but not limited to a breach of the Terms. If you wish to terminate your account, you may simply discontinue using the Service.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Changes to Terms</h2>
                <p className="text-gray-700 leading-relaxed">
                  We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">13. Contact Information</h2>
                <p className="text-gray-700 leading-relaxed">
                  If you have any questions about these Terms of Service, please contact us at:
                </p>
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-700">
                    <strong>Email:</strong> legal@jobgenie.com<br />
                    <strong>Address:</strong> 123 Market Street, Suite 456, San Francisco, CA 94102
                  </p>
                </div>
              </section>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <ScaleIcon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Questions About Our Terms?
            </h2>
            <p className="text-gray-600 mb-6">
              Our legal team is here to help clarify any questions you may have.
            </p>
            <a
              href="/contact"
              className="btn-primary px-8 py-3"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}