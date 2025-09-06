'use client';

import { Download, UserPlus, Settings, TrendingUp, CheckCircle } from 'lucide-react';

const steps = [
  {
    icon: Download,
    title: 'Choose an Index',
    description: 'Nify 50, Sensex or Bank Nifty',
    color: 'bg-blue-500'
  },
  {
    icon: UserPlus,
    title: 'Predict Open & Close ',
    description: 'Enter your forecast for the next trading day',
    color: 'bg-green-500'
  },
  {
    icon: Settings,
    title: 'Submit Your Entry ',
    description: 'Before the market opens',
    color: 'bg-purple-500'
  },
  {
    icon: TrendingUp,
    title: 'Lowest Error Wins ',
    description: 'Rankings are based on how close your prediction is to actual values',
    color: 'bg-orange-500'
  }
];

export default function HowToUse() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            How to play
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Start your smart investing journey in just 4 simple steps. No experience required.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Connection Line */}
            <div className="hidden lg:block absolute left-8 top-20 bottom-20 w-px bg-gradient-to-b from-blue-200 via-green-200 via-purple-200 to-orange-200" />
            
            <div className="space-y-12">
              {steps.map((step, index) => (
                <div key={index} className="relative flex flex-col lg:flex-row items-start lg:items-center gap-8">
                  {/* Icon */}
                  <div className="relative">
                    <div className={`${step.color} w-16 h-16 rounded-full flex items-center justify-center shadow-lg`}>
                      <step.icon className="h-8 w-8 text-white" />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-white border-2 border-slate-200 rounded-full w-8 h-8 flex items-center justify-center">
                      <span className="text-slate-600 font-bold text-sm">{index + 1}</span>
                    </div>
                  </div>
                  
                  {/* Content */}
                  <div className="flex-1 lg:pl-8">
                    <h3 className="text-2xl font-bold text-slate-900 mb-3">
                      {step.title}
                    </h3>
                    <p className="text-slate-600 text-lg leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                  
                  {/* Visual Element */}
                  <div className="hidden lg:block w-32 h-20 bg-gradient-to-r from-slate-100 to-slate-50 rounded-lg border border-slate-200 flex items-center justify-center">
                    <div className={`w-3 h-3 ${step.color} rounded-full animate-pulse`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl p-8 inline-block">
              <div className="flex items-center justify-center gap-3 mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
                <span className="text-2xl font-bold text-slate-900">Ready to Start?</span>
              </div>
              <p className="text-slate-600 mb-6">
                Join thousands of smart investors who are already using StockNova
              </p>
              <button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                Download Now - It's Free!
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}