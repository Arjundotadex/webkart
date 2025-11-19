import { Play, Mail, Phone, MapPin, Facebook, Twitter, Linkedin } from "lucide-react";
import logo from "figma:asset/f0f4d5d7bd8b726ceec2c8a56857d47583bf725c.png";

export function Footer() {
  return (
    <footer className="relative bg-black text-white/50 py-12 sm:py-16 md:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-[1400px] mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src={logo} alt="WebKart Logo" className="w-20 h-20 object-contain" />
            </div>
            <p className="text-white/50 leading-relaxed">
              Building high-converting funnels for video editing agencies worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white mb-6">Quick Links</h3>
            <ul className="space-y-3">
              <li>
                <a href="#services" className="text-white/50 hover:text-orange-400 transition-colors">
                  Services
                </a>
              </li>
              <li>
                <a href="#projects" className="text-white/50 hover:text-orange-400 transition-colors">
                  Work
                </a>
              </li>
              <li>
                <a href="#testimonials" className="text-white/50 hover:text-orange-400 transition-colors">
                  Testimonials
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-white/50 hover:text-orange-400 transition-colors">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white mb-6">Services</h3>
            <ul className="space-y-3">
              <li className="text-white/50">Funnel Design</li>
              <li className="text-white/50">Web Development</li>
              <li className="text-white/50">Landing Pages</li>
              <li className="text-white/50">Analytics Setup</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white mb-6">Get In Touch</h3>
            <ul className="space-y-4 mb-8">
              <li className="flex items-center gap-3 text-white/50 group">
                <Mail className="w-5 h-5 text-orange-500/50 group-hover:text-orange-400 transition-colors" />
                <a href="mailto:contact@webkart.eu" className="hover:text-white transition-colors">
                  contact@webkart.eu
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/50 group">
                <Phone className="w-5 h-5 text-orange-500/50 group-hover:text-orange-400 transition-colors" />
                <a href="tel:+15551234567" className="hover:text-white transition-colors">
                  +1 (555) 123-4567
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/50">
                <MapPin className="w-5 h-5 text-orange-500/50" />
                Berlin, Germany
              </li>
            </ul>
            
            {/* Social Icons */}
            <div className="flex gap-4">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-orange-400 hover:border-orange-400/50 hover:bg-orange-500/10 transition-all duration-300 cursor-hover"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a 
                href="https://twitter.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-orange-400 hover:border-orange-400/50 hover:bg-orange-500/10 transition-all duration-300 cursor-hover"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-orange-400 hover:border-orange-400/50 hover:bg-orange-500/10 transition-all duration-300 cursor-hover"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a 
                href="mailto:contact@webkart.eu"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-orange-400 hover:border-orange-400/50 hover:bg-orange-500/10 transition-all duration-300 cursor-hover"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40">
            © 2025 WebKart. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/40 hover:text-orange-400 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/40 hover:text-orange-400 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl -z-10" />
    </footer>
  );
}