import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <div className="pt-24 pb-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="max-w-4xl mx-auto">
            <CardContent className="p-8">
              <h1 className="text-3xl font-bold mb-6">Terms of Service</h1>
              
              <div className="prose prose-slate max-w-none">
                <p className="text-lg mb-6">Last updated: June 17, 2025</p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">1. Introduction</h2>
                <p>
                  Welcome to Voila. These Terms of Service ("Terms") govern your access to and use of the Voila website and services, including any content, functionality, and services offered on or through our website (collectively, the "Service").
                </p>
                <p className="mt-4">
                  Please read these Terms carefully before you start to use the Service. By using the Service, you accept and agree to be bound and abide by these Terms. If you do not agree to these Terms, you must not access or use the Service.
                </p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">2. Eligibility</h2>
                <p>
                  The Service is offered and available to users who are 18 years of age or older. By using the Service, you represent and warrant that you are of legal age to form a binding contract with Voila and meet all of the foregoing eligibility requirements. If you do not meet all of these requirements, you must not access or use the Service.
                </p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">3. Account Registration</h2>
                <p>
                  To access certain features of the Service, you may be required to register for an account. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete.
                </p>
                <p className="mt-4">
                  You are responsible for safeguarding the password that you use to access the Service and for any activities or actions under your password. You agree not to disclose your password to any third party. You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.
                </p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">4. Subscription and Payment</h2>
                <p>
                  Some aspects of the Service may be provided for a fee. You will be required to select a payment plan and provide accurate payment information. You agree to pay all fees at the prices then in effect for your subscription.
                </p>
                <p className="mt-4">
                  You authorize us to charge your chosen payment method for all fees incurred. If your payment method fails or your account is past due, we may collect fees using other collection mechanisms. Your obligation to pay fees continues through the end of your subscription period.
                </p>
                <p className="mt-4">
                  All fees are exclusive of all taxes, levies, or duties imposed by taxing authorities, and you shall be responsible for payment of all such taxes, levies, or duties.
                </p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">5. Free Trial</h2>
                <p>
                  We may offer a free trial subscription for a limited period. At the end of the free trial period, we will automatically charge the payment method you provided during registration unless you cancel your subscription before the end of the trial period.
                </p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">6. Cancellation and Refunds</h2>
                <p>
                  You may cancel your subscription at any time through your account settings or by contacting our customer support team. Upon cancellation, your subscription will remain active until the end of your current billing period, after which it will not renew.
                </p>
                <p className="mt-4">
                  Refunds are provided at our discretion and in accordance with applicable laws. For one-time purchases, we may offer refunds within 14 days of purchase if the service has not been delivered or if there are significant issues with the delivered product.
                </p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">7. Intellectual Property Rights</h2>
                <p>
                  The Service and its entire contents, features, and functionality (including but not limited to all information, software, text, displays, images, video, and audio, and the design, selection, and arrangement thereof) are owned by Voila, its licensors, or other providers of such material and are protected by copyright, trademark, patent, trade secret, and other intellectual property or proprietary rights laws.
                </p>
                <p className="mt-4">
                  You are granted a limited, non-exclusive, non-transferable, revocable license to access and use the Service for your personal or business purposes. You may not reproduce, distribute, modify, create derivative works of, publicly display, publicly perform, republish, download, store, or transmit any of the material on our Service, except as follows:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>Your computer may temporarily store copies of such materials in RAM incidental to your accessing and viewing those materials.</li>
                  <li>You may store files that are automatically cached by your Web browser for display enhancement purposes.</li>
                  <li>You may print or download one copy of a reasonable number of pages of the website for your own personal, non-commercial use and not for further reproduction, publication, or distribution.</li>
                  <li>If we provide social media features with certain content, you may take such actions as are enabled by such features.</li>
                </ul>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">8. User Content</h2>
                <p>
                  The Service may allow you to upload, submit, store, send, or receive content, including but not limited to property information, images, and other materials ("User Content"). You retain ownership of any intellectual property rights that you hold in that User Content.
                </p>
                <p className="mt-4">
                  When you upload, submit, store, send, or receive User Content to or through the Service, you give Voila a worldwide license to use, host, store, reproduce, modify, create derivative works, communicate, publish, publicly perform, publicly display, and distribute such User Content for the limited purpose of providing the Service to you.
                </p>
                <p className="mt-4">
                  You represent and warrant that you own or have the necessary rights to grant us the license to use the User Content as described above, and that the User Content does not violate any third party's intellectual property or other rights.
                </p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">9. Prohibited Uses</h2>
                <p>
                  You may use the Service only for lawful purposes and in accordance with these Terms. You agree not to use the Service:
                </p>
                <ul className="list-disc pl-6 space-y-2 mt-4">
                  <li>In any way that violates any applicable federal, state, local, or international law or regulation.</li>
                  <li>To transmit, or procure the sending of, any advertising or promotional material, including any "junk mail," "chain letter," "spam," or any other similar solicitation.</li>
                  <li>To impersonate or attempt to impersonate Voila, a Voila employee, another user, or any other person or entity.</li>
                  <li>To engage in any other conduct that restricts or inhibits anyone's use or enjoyment of the Service, or which, as determined by us, may harm Voila or users of the Service, or expose them to liability.</li>
                </ul>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">10. Limitation of Liability</h2>
                <p>
                  In no event will Voila, its affiliates, or their licensors, service providers, employees, agents, officers, or directors be liable for damages of any kind, under any legal theory, arising out of or in connection with your use, or inability to use, the Service, including any direct, indirect, special, incidental, consequential, or punitive damages, including but not limited to, personal injury, pain and suffering, emotional distress, loss of revenue, loss of profits, loss of business or anticipated savings, loss of use, loss of goodwill, loss of data, and whether caused by tort (including negligence), breach of contract, or otherwise, even if foreseeable.
                </p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">11. Indemnification</h2>
                <p>
                  You agree to defend, indemnify, and hold harmless Voila, its affiliates, licensors, and service providers, and its and their respective officers, directors, employees, contractors, agents, licensors, suppliers, successors, and assigns from and against any claims, liabilities, damages, judgments, awards, losses, costs, expenses, or fees (including reasonable attorneys' fees) arising out of or relating to your violation of these Terms or your use of the Service.
                </p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">12. Changes to the Terms</h2>
                <p>
                  We may revise and update these Terms from time to time in our sole discretion. All changes are effective immediately when we post them, and apply to all access to and use of the Service thereafter.
                </p>
                <p className="mt-4">
                  Your continued use of the Service following the posting of revised Terms means that you accept and agree to the changes. You are expected to check this page frequently so you are aware of any changes, as they are binding on you.
                </p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">13. Governing Law and Jurisdiction</h2>
                <p>
                  These Terms and any dispute or claim arising out of or in connection with them or their subject matter or formation (including non-contractual disputes or claims) shall be governed by and construed in accordance with the laws of the United Kingdom, without giving effect to any choice or conflict of law provision or rule.
                </p>
                <p className="mt-4">
                  Any legal suit, action, or proceeding arising out of, or related to, these Terms or the Service shall be instituted exclusively in the courts of the United Kingdom, although we retain the right to bring any suit, action, or proceeding against you for breach of these Terms in your country of residence or any other relevant country.
                </p>
                
                <h2 className="text-2xl font-semibold mt-8 mb-4">14. Contact Us</h2>
                <p>
                  If you have any questions about these Terms, please contact us at:
                </p>
                <p className="mt-4">
                  <strong>Email:</strong> legal@voila.com<br />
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

export default TermsOfService;