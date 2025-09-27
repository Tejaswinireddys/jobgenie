import { motion } from 'framer-motion';
import Layout from '@/components/layout/Layout';
import {
  ShieldCheckIcon,
  EyeSlashIcon,
  LockClosedIcon,
} from '@heroicons/react/24/outline';

export default function PrivacyPolicy() {
  return (
    <Layout
      title="Privacy Policy - JobGenie"
      description="JobGenie's Privacy Policy. Learn how we collect, use, and protect your personal information on our AI-powered job search platform."
    >
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary-50 via-white to-purple-50 pt-16 pb-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <ShieldCheckIcon className="w-16 h-16 text-primary-600 mx-auto mb-6" />
            <h1 className="heading-1 text-gray-900 mb-6">
              Privacy Policy
            </h1>
            <p className="body-large text-gray-600">
              Last updated: January 1, 2024
            </p>
          </motion.div>
        </div>
      </section>

      {/* Privacy Content */}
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
                <h2 className="text-2xl font-bold text-gray-900 mb-4">1. Introduction</h2>
                <p className="text-gray-700 leading-relaxed">
                  JobGenie ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our AI-powered job search platform. Please read this policy carefully to understand our practices regarding your personal data.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">2. Information We Collect</h2>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">2.1 Personal Information</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We collect information you provide directly to us, including:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
                  <li>Name, email address, phone number, and other contact information</li>
                  <li>Resume, cover letters, and other career-related documents</li>
                  <li>Work history, skills, education, and professional preferences</li>
                  <li>Job search preferences including location, salary expectations, and job types</li>
                  <li>Account credentials and security information</li>
                  <li>Payment information (processed securely through third-party providers)</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">2.2 Automatically Collected Information</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  When you use our Service, we automatically collect:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
                  <li>Device information (IP address, browser type, operating system)</li>
                  <li>Usage data (pages visited, time spent, features used)</li>
                  <li>Log data (access times, error logs, crash reports)</li>
                  <li>Cookies and similar tracking technologies</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">2.3 Third-Party Information</h3>
                <p className="text-gray-700 leading-relaxed">
                  With your consent, we may collect information from third-party sources such as LinkedIn, job boards, and other professional platforms to enhance your profile and job matching accuracy.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">3. How We Use Your Information</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We use your information to:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>Provide and maintain our AI-powered job search services</li>
                  <li>Match you with relevant job opportunities using machine learning algorithms</li>
                  <li>Generate and customize application materials on your behalf</li>
                  <li>Automatically submit job applications according to your preferences</li>
                  <li>Provide career coaching and interview preparation tools</li>
                  <li>Analyze job search performance and provide insights</li>
                  <li>Send notifications about job matches, application status, and service updates</li>
                  <li>Process payments and manage your subscription</li>
                  <li>Improve our services through data analysis and machine learning</li>
                  <li>Ensure security and prevent fraud</li>
                  <li>Comply with legal obligations</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">4. Information Sharing and Disclosure</h2>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">4.1 With Your Consent</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We share your information with employers when you apply to their job postings through our platform. This includes your resume, cover letter, and application materials.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">4.2 Service Providers</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We work with trusted third-party service providers who assist us in operating our platform:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
                  <li>Cloud hosting and storage providers</li>
                  <li>Payment processing companies</li>
                  <li>Email and communication services</li>
                  <li>Analytics and monitoring tools</li>
                  <li>Customer support platforms</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">4.3 Legal Requirements</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We may disclose your information if required by law, regulation, or legal process, or to protect the rights, property, or safety of JobGenie, our users, or others.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">4.4 Business Transfers</h3>
                <p className="text-gray-700 leading-relaxed">
                  In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of that transaction. We will notify you before your information is transferred and becomes subject to a different privacy policy.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">5. Data Security</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We implement robust security measures to protect your personal information:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700">
                  <li>End-to-end encryption for data transmission</li>
                  <li>Encrypted storage of sensitive information</li>
                  <li>Regular security audits and vulnerability assessments</li>
                  <li>Access controls and authentication protocols</li>
                  <li>Employee training on data protection practices</li>
                  <li>Compliance with industry security standards (SOC 2, ISO 27001)</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">6. Your Rights and Choices</h2>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">6.1 Access and Control</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  You have the right to:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
                  <li>Access, update, or delete your personal information</li>
                  <li>Export your data in a portable format</li>
                  <li>Control privacy settings and notification preferences</li>
                  <li>Opt-out of certain data processing activities</li>
                  <li>Request information about how your data is used</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">6.2 Communication Preferences</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  You can control the communications you receive from us:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-6">
                  <li>Job match notifications</li>
                  <li>Application status updates</li>
                  <li>Marketing emails and newsletters</li>
                  <li>SMS notifications (where applicable)</li>
                </ul>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">6.3 Data Retention</h3>
                <p className="text-gray-700 leading-relaxed">
                  We retain your personal information for as long as necessary to provide our services or as required by law. You can request deletion of your account and data at any time, subject to certain legal and operational requirements.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">7. Cookies and Tracking Technologies</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  We use cookies and similar technologies to:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-gray-700 mb-4">
                  <li>Remember your preferences and settings</li>
                  <li>Authenticate your identity and maintain sessions</li>
                  <li>Analyze usage patterns and improve our services</li>
                  <li>Provide personalized content and recommendations</li>
                </ul>
                <p className="text-gray-700 leading-relaxed">
                  You can control cookie settings through your browser preferences, though some features may not function properly if cookies are disabled.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">8. International Data Transfers</h2>
                <p className="text-gray-700 leading-relaxed">
                  JobGenie is based in the United States. If you are accessing our services from outside the US, please note that your information may be transferred to, stored, and processed in the US and other countries where our service providers operate. We implement appropriate safeguards to protect your information during international transfers.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">9. Children's Privacy</h2>
                <p className="text-gray-700 leading-relaxed">
                  Our services are not intended for individuals under the age of 16. We do not knowingly collect personal information from children under 16. If we become aware that we have collected personal information from a child under 16, we will take steps to delete such information.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">10. Regional Privacy Rights</h2>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-3">10.1 GDPR (European Union)</h3>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If you are in the EU, you have additional rights under GDPR, including the right to data portability, the right to be forgotten, and the right to object to processing.
                </p>

                <h3 className="text-xl font-semibold text-gray-900 mb-3">10.2 CCPA (California)</h3>
                <p className="text-gray-700 leading-relaxed">
                  California residents have the right to know what personal information is collected, the right to delete personal information, and the right to opt-out of the sale of personal information. We do not sell your personal information.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">11. Changes to This Privacy Policy</h2>
                <p className="text-gray-700 leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any material changes by posting the new policy on this page and updating the "Last updated" date. For significant changes, we may provide additional notice through email or platform notifications.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">12. Contact Us</h2>
                <p className="text-gray-700 leading-relaxed mb-4">
                  If you have questions about this Privacy Policy or our data practices, please contact us:
                </p>
                <div className="p-4 bg-gray-50 rounded-lg">
                  <p className="text-gray-700">
                    <strong>Privacy Officer:</strong> privacy@jobgenie.com<br />
                    <strong>General Inquiries:</strong> support@jobgenie.com<br />
                    <strong>Address:</strong> 123 Market Street, Suite 456, San Francisco, CA 94102<br />
                    <strong>Phone:</strong> +1 (555) 123-4567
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
            <EyeSlashIcon className="w-12 h-12 text-primary-600 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Your Privacy Matters
            </h2>
            <p className="text-gray-600 mb-6">
              Have questions about how we protect your data? We're here to help.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="btn-primary px-8 py-3"
              >
                Contact Privacy Team
              </a>
              <a
                href="mailto:privacy@jobgenie.com"
                className="btn-outline px-8 py-3"
              >
                Email Privacy Officer
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}