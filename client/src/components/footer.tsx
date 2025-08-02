import { Leaf, Facebook, Instagram, Twitter, Youtube } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Leaf className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-xl font-[Montserrat]">Crescent Enterprises</span>
            </div>
            <p className="text-gray-300">
              Your trusted partner in natural wellness, providing premium organic supplements for optimal health.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-accent transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4 font-[Montserrat]">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-accent transition-colors">Shop All Products</a></li>
              <li><a href="#" className="text-gray-300 hover:text-accent transition-colors">Best Sellers</a></li>
              <li><a href="#" className="text-gray-300 hover:text-accent transition-colors">New Arrivals</a></li>
              <li><a href="#" className="text-gray-300 hover:text-accent transition-colors">Sale Items</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-lg mb-4 font-[Montserrat]">Support</h4>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-300 hover:text-accent transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-gray-300 hover:text-accent transition-colors">FAQ</a></li>
              <li><a href="#" className="text-gray-300 hover:text-accent transition-colors">Shipping Info</a></li>
              <li><a href="#" className="text-gray-300 hover:text-accent transition-colors">Returns</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-lg mb-4 font-[Montserrat]">Contact</h4>
            <div className="space-y-2 text-gray-300">
              <div className="flex items-center space-x-2">
                <span>📞</span>
                <span>1-800-WELLNESS</span>
              </div>
              <div className="flex items-center space-x-2">
                <span>✉️</span>
                <span>support@crescententerprises.com</span>
              </div>
              <div className="flex items-start space-x-2">
                <span>📍</span>
                <span>123 Wellness Way<br />Natural City, NC 12345</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-300">
            © 2024 Crescent Enterprises. All rights reserved. |{" "}
            <a href="#" className="hover:text-accent transition-colors">Privacy Policy</a> |{" "}
            <a href="#" className="hover:text-accent transition-colors">Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  );
}
