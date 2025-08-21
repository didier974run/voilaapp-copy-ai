import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h1 className="text-3xl font-bold mb-6">Privacy Policy</h1>
              
              <div className="prose prose-slate max-w-none">
                <p className="text-lg mb-6">Last updated: June 17, 2025</p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">1. Introduction</h2>
                <p>
                  Welcome to Voila ("we," "our," or "us"). We are committed to protecting your privacy and handling your data in an open and transparent manner. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
                </p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">2. Information We Collect</h2>
                <p>We may collect the following types of information:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>
                    <strong>Personal Information:</strong> Name, email address, phone number, company name, and other contact details you provide when signing up or contacting us.
                  </li>
                  <li>
                    <strong>Property Information:</strong> URLs and details of properties you submit for video creation.
                  </li>
                  <li>
                    <strong>Payment Information:</strong> Credit card details, billing address, and other payment-related information (processed securely through our payment processors).
                  </li>
                  <li>
                    <strong>Usage Data:</strong> Information about how you use our website and services, including IP address, browser type, pages visited, time spent on pages, and other analytics data.
                  </li>
                  <li>
                    <strong>Marketing Preferences:</strong> Your preferences for receiving marketing communications from us.
                  </li>
                </ul>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">3. How We Use Your Information</h2>
                <p>We use the information we collect for various purposes, including:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Providing and maintaining our services</li>
                  <li>Processing and fulfilling your orders</li>
                  <li>Communicating with you about your account or transactions</li>
                  <li>Sending you technical notices, updates, and support messages</li>
                  <li>Responding to your comments, questions, and requests</li>
                  <li>Improving our website and services</li>
                  <li>Marketing and promoting our services to you</li>
                  <li>Protecting our rights, property, or safety, and that of our users</li>
                </ul>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">4. Sharing Your Information</h2>
                <p>We may share your information with:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>
                    <strong>Service Providers:</strong> Third-party vendors who provide services on our behalf, such as payment processing, data analysis, email delivery, hosting, and customer service.
                  </li>
                  <li>
                    <strong>Business Partners:</strong> Companies we partner with to offer joint promotional offers or related products and services.
                  </li>
                  <li>
                    <strong>Legal Requirements:</strong> When required by law or to respond to legal process, to protect our rights, or to protect the safety of others.
                  </li>
                  <li>
                    <strong>Business Transfers:</strong> In connection with a merger, acquisition, or sale of assets.
                  </li>
                </ul>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">5. Your Rights and Choices</h2>
                <p>Depending on your location, you may have certain rights regarding your personal information, including:</p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Accessing, updating, or deleting your information</li>
                  <li>Objecting to our use of your information</li>
                  <li>Requesting that we limit our use of your personal information</li>
                  <li>Requesting portability of your personal information</li>
                  <li>Opting out of marketing communications</li>
                </ul>
                <p className="mt-4">
                  To exercise these rights, please contact us using the information provided in the "Contact Us" section below.
                </p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">6. Data Security</h2>
                <p>
                  We implement appropriate technical and organizational measures to protect your personal information against unauthorized or unlawful processing, accidental loss, destruction, or damage. However, no method of transmission over the Internet or electronic storage is 100% secure, so we cannot guarantee absolute security.
                </p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">7. Data Retention</h2>
                <p>
                  We retain your personal information for as long as necessary to fulfill the purposes outlined in this Privacy Policy, unless a longer retention period is required or permitted by law.
                </p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">8. Children's Privacy</h2>
                <p>
                  Our services are not directed to individuals under the age of 16. We do not knowingly collect personal information from children under 16. If we become aware that we have collected personal information from a child under 16, we will take steps to delete such information.
                </p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">9. International Transfers</h2>
                <p>
                  Your information may be transferred to, and maintained on, computers located outside of your state, province, country, or other governmental jurisdiction where the data protection laws may differ from those in your jurisdiction.
                </p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">10. Changes to This Privacy Policy</h2>
                <p>
                  We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date at the top of this Privacy Policy.
                </p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">11. Contact Us</h2>
                <p>
                  If you have any questions about this Privacy Policy, please contact us at:
                </p>
                <p className="mt-4">
                  <strong>Email:</strong> privacy@voila.com<br />
                  <strong>Address:</strong> 123 Property Lane, London, UK, SW1A 1AA
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default PrivacyPolicy;