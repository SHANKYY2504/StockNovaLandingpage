'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Play, Smartphone } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
      
      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          {/* Left Content */}
          <div className={`flex-1 text-center lg:text-left transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-2 mb-6">
              <Smartphone className="h-4 w-4 text-blue-400" />
              <span className="text-blue-300 text-sm font-medium">Now Available on Android</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent leading-tight">
              Stock<span className="text-blue-400">Nova</span>
            </h1>
            
            <p className="text-xl md:text-2xl text-slate-300 mb-8 leading-relaxed max-w-2xl">
              Your intelligent companion for stock market insights, real-time analysis, and smart investment decisions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-6 rounded-xl text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <Play className="h-5 w-5 mr-2" />
                Download on Play Store
                <ArrowRight className="h-5 w-5 ml-2" />
              </Button>
              
              <Button 
                variant="outline" 
                size="lg"
                className="border-slate-600 text-slate-200 hover:bg-slate-800 px-8 py-6 rounded-xl text-lg font-semibold backdrop-blur-sm"
              >
                Learn More
              </Button>
            </div>
            
            <div className="flex items-center gap-8 mt-12 justify-center lg:justify-start text-sm text-slate-400">
              {/* <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span>Real-time Data</span>
              </div> */}
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
                <span>AI Insights</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
                <span>Free to Use</span>
              </div>
            </div>
          </div>
          
          {/* Right Content - App Mockup */}
          <div className={`flex-1 flex justify-center transform transition-all duration-1000 delay-300 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <div className="relative">
              <div className="w-72 h-[600px] bg-gradient-to-b from-slate-800 to-slate-900 rounded-[2.5rem] p-2 shadow-2xl">
                <div className="w-full h-full bg-gradient-to-b from-slate-900 to-black rounded-[2rem] p-6 relative overflow-hidden">
                  {/* Status Bar */}
                  <div className="flex justify-between items-center text-white text-xs mb-8">
                    <span>9:41</span>
                    <div className="flex gap-1">
                      <div className="w-4 h-2 bg-white rounded-sm" />
                      <div className="w-4 h-2 bg-white rounded-sm" />
                      <div className="w-4 h-2 bg-white rounded-sm" />
                    </div>
                  </div>
                  
                  {/* App Content */}
                  <div className="text-center mb-6">
                    <h3 className="text-white text-2xl font-bold mb-2">StockNova</h3>
                    <p className="text-slate-400 text-sm">Market Dashboard</p>
                  </div>
                  
                  {/* Mock Chart */}
                  <div className="bg-slate-800/50 rounded-xl p-4 mb-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white font-semibold">AAPL</span>
                      <span className="text-green-400 text-sm">+2.34%</span>
                    </div>
                    <div className="h-20 bg-gradient-to-r from-blue-500/20 to-green-500/20 rounded-lg flex items-end justify-center">
                      <div className="text-green-400 text-xs">📈 Trending Up</div>
                    </div>
                  </div>
                  
                  {/* Mock Buttons */}
                  <div className="space-y-3">
                    <div className="bg-blue-600 rounded-lg p-3 text-center">
                      <span className="text-white font-medium">View Analysis</span>
                    </div>
                    <div className="bg-slate-700 rounded-lg p-3 text-center">
                      <span className="text-white font-medium">Add to Watchlist</span>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold animate-bounce">
                Live
              </div>
              <div className="absolute -bottom-4 -left-4 bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                AI Powered
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}