"use client";

import { FaFacebookF, FaTwitter, FaLinkedinIn, FaInstagram } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-purple-900/80 via-purple-800/80 to-purple-900/80 text-white py-12 mt-20 backdrop-blur-lg border-t border-purple-400/30">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand Info */}
        <div>
          <h3 className="text-2xl font-bold mb-4">ADmyBRAND AI Suite</h3>
          <p className="text-gray-300 text-sm">
            AI-powered tools to supercharge your marketing campaigns, boost ROI, and make smarter decisions.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
          <ul className="space-y-2 text-gray-300">
            <li><a href="#features" className="hover:text-purple-300 transition-colors">Features</a></li>
            <li><a href="#pricing" className="hover:text-purple-300 transition-colors">Pricing</a></li>
            <li><a href="#testimonials" className="hover:text-purple-300 transition-colors">Testimonials</a></li>
            <li><a href="#faq" className="hover:text-purple-300 transition-colors">FAQ</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold mb-4 text-lg">Contact</h4>
          <p className="text-gray-300 text-sm">support@admybrand.com</p>
          <p className="text-gray-300 text-sm">+1 (555) 123-4567</p>
          <p className="text-gray-300 text-sm">123 AI Street, Tech City</p>
        </div>

        {/* Social Media */}
        <div>
          <h4 className="font-semibold mb-4 text-lg">Follow Us</h4>
          <div className="flex space-x-4">
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-purple-500 hover:shadow-purple-400/50 hover:shadow-lg transition-all">
              <FaFacebookF size={16} />
            </a>
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-purple-500 hover:shadow-purple-400/50 hover:shadow-lg transition-all">
              <FaTwitter size={16} />
            </a>
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-purple-500 hover:shadow-purple-400/50 hover:shadow-lg transition-all">
              <FaLinkedinIn size={16} />
            </a>
            <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-purple-500 hover:shadow-purple-400/50 hover:shadow-lg transition-all">
              <FaInstagram size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-10 border-t border-purple-500/30 pt-6 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} ADmyBRAND. All rights reserved.
      </div>
    </footer>
  );
}
