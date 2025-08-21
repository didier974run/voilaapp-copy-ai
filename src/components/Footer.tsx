const Footer = () => {
  return <footer className="bg-trueview-dark text-white py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <img src="/lovable-uploads/fedeb7a7-8683-48e6-a91b-9bb3dcb9a499.png" alt="Voila Logo" className="w-8 h-8" />
              <span className="text-xl font-bold">Voila</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Revolutionary AI-powered video technology that transforms property photos into cinematic experiences, 
              helping real estate professionals showcase properties like never before.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-trueview-green transition-colors">Twitter</a>
              <a href="https://www.linkedin.com/company/voilaapp/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-trueview-green transition-colors">LinkedIn</a>
              <a href="https://www.instagram.com/voilarealty/" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-trueview-green transition-colors">Instagram</a>
              <a href="https://www.youtube.com/@Voila-f1k" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-trueview-green transition-colors">YouTube</a>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-trueview-green transition-colors">Features</a></li>
              <li><a href="#" className="hover:text-trueview-green transition-colors">Pricing</a></li>
              <li><a href="#" className="hover:text-trueview-green transition-colors">API</a></li>
              <li><a href="#" className="hover:text-trueview-green transition-colors">Integrations</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-300">
              <li><a href="#" className="hover:text-trueview-green transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-trueview-green transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-trueview-green transition-colors">Training</a></li>
              <li><a href="#" className="hover:text-trueview-green transition-colors">Community</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2025 Voila. All rights reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="/privacy-policy" className="text-gray-400 hover:text-trueview-green text-sm transition-colors">Privacy Policy</a>
            <a href="/terms-of-service" className="text-gray-400 hover:text-trueview-green text-sm transition-colors">Terms of Service</a>
            <a href="/cookie-policy" className="text-gray-400 hover:text-trueview-green text-sm transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>;
};
export default Footer;
