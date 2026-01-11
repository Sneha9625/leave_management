import { Shield, Mail, Phone, MapPin } from "lucide-react";
function Footer() {
  return <footer className="bg-gray-900 text-gray-300 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-6">
          {
    /* About */
  }
          <div>
            <div className="flex items-center mb-4">
              <Shield className="w-6 h-6 text-indigo-400 mr-2" />
              <h3 className="font-semibold text-white">LeaveMS</h3>
            </div>
            <p className="text-sm">
              Advanced Test-Based Leave Management System ensuring learning continuity through
              academic evaluation.
            </p>
          </div>

          {
    /* Quick Links */
  }
          <div>
            <h3 className="font-semibold text-white mb-4">Quick Links</h3>
            <ul className="text-sm space-y-2">
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  About System
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  Guidelines
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  Support
                </a>
              </li>
            </ul>
          </div>

          {
    /* Contact */
  }
          <div>
            <h3 className="font-semibold text-white mb-4">Contact</h3>
            <ul className="text-sm space-y-2">
              <li className="flex items-center">
                <Mail className="w-4 h-4 mr-2 text-indigo-400" />
                support@university.edu
              </li>
              <li className="flex items-center">
                <Phone className="w-4 h-4 mr-2 text-indigo-400" />
                +1 (555) 123-4567
              </li>
              <li className="flex items-center">
                <MapPin className="w-4 h-4 mr-2 text-indigo-400" />
                University Campus
              </li>
            </ul>
          </div>

          {
    /* Help */
  }
          <div>
            <h3 className="font-semibold text-white mb-4">Help & Resources</h3>
            <ul className="text-sm space-y-2">
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  User Manual
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  Test Guidelines
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-indigo-400 transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm">
            <p>&copy; 2026 University Leave Management System. All rights reserved.</p>
            <p className="mt-2 md:mt-0">
              Designed for academic excellence and learning continuity
            </p>
          </div>
        </div>
      </div>
    </footer>;
}
export {
  Footer
};
