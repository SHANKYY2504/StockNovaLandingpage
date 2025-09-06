'use client';

import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { 
  Play, 
  Mail, 
  MessageCircle, 
  Twitter, 
  Instagram, 
  Linkedin,
  TrendingUp,
  Shield,
  Heart,
  ExternalLink
} from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-12">
          
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold">StockNova</span>
            </div>
            
            <p className="text-slate-300 text-lg leading-relaxed mb-8 max-w-md">
              Your intelligent companion for smart investing. Join thousands of investors making better decisions with AI-powered insights.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-6 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <Play className="h-5 w-5 mr-2" />
                Download on Play Store
                <ExternalLink className="h-4 w-4 ml-2" />
              </Button>
            </div>
            
            <div className="flex items-center gap-2 mt-6 text-sm text-slate-400">
              <Shield className="h-4 w-4" />
              <span>100% Free • No Ads • Secure</span>
            </div>
          </div>
          
          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-4">
              <li><a href="#features" className="text-slate-300 hover:text-white transition-colors hover:underline">Features</a></li>
              <li><a href="#how-to-use" className="text-slate-300 hover:text-white transition-colors hover:underline">How to Use</a></li>
              <li><a href="#partners" className="text-slate-300 hover:text-white transition-colors hover:underline">Partners</a></li>
              <li><a href="#faq" className="text-slate-300 hover:text-white transition-colors hover:underline">FAQ</a></li>
              <li><a href="#about" className="text-slate-300 hover:text-white transition-colors hover:underline">About Us</a></li>
            </ul>
          </div>
          
          {/* Support & Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Support</h3>
            <ul className="space-y-4">
              <li>
                <a href="mailto:support@stocknova.app" className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors group">
                  <Mail className="h-4 w-4 group-hover:scale-110 transition-transform" />
                  <span>support@stocknova.app</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center gap-3 text-slate-300 hover:text-white transition-colors group">
                  <MessageCircle className="h-4 w-4 group-hover:scale-110 transition-transform" />
                  <span>Live Chat</span>
                </a>
              </li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors hover:underline">Help Center</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors hover:underline">Privacy Policy</a></li>
              <li><a href="#" className="text-slate-300 hover:text-white transition-colors hover:underline">Terms of Service</a></li>
            </ul>
          </div>
        </div>
        
        <Separator className="my-12 bg-slate-700" />
        
        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2 text-slate-400">
            <span>© {currentYear} StockNova. Made with</span>
            <Heart className="h-4 w-4 text-red-500 fill-current" />
            <span>by Shashank jha.</span>
          </div>
          
          <div className="flex items-center gap-6">
            <span className="text-slate-400 text-sm">Follow us:</span>
            <div className="flex gap-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-slate-800 hover:bg-blue-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-slate-800 hover:bg-pink-600 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 bg-slate-800 hover:bg-blue-700 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}