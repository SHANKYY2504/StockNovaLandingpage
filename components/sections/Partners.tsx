'use client';

import { Button } from '@/components/ui/button';
import { Users, Handshake, Building2, Globe, ArrowRight } from 'lucide-react';

const partners = [
  {
    name: 'TradingHub Community',
    type: 'Trading Community',
    members: '15K+ Members',
    description: 'Leading online trading community'
  },
  {
    name: 'InvestorCircle',
    type: 'Investment Club',
    members: '8K+ Members',
    description: 'Professional investor network'
  },
  {
    name: 'FinTech Alliance',
    type: 'Industry Alliance',
    members: '25+ Companies',
    description: 'Financial technology consortium'
  },
  {
    name: 'StockEducate',
    type: 'Educational Platform',
    members: '30K+ Students',
    description: 'Stock market education platform'
  }
];

export default function Partners() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Community Partners
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We collaborate with leading communities and organizations to bring you the best investment resources and networking opportunities.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {partners.map((partner, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-6 shadow-lg border border-slate-100 hover:shadow-xl hover:border-slate-200 transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
            >
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                <Building2 className="h-6 w-6 text-white" />
              </div>
              
              <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-600 transition-colors">
                {partner.name}
              </h3>
              
              <div className="text-sm text-blue-600 font-medium mb-2">
                {partner.type}
              </div>
              
              <div className="flex items-center gap-2 text-sm text-slate-500 mb-3">
                <Users className="h-4 w-4" />
                <span>{partner.members}</span>
              </div>
              
              <p className="text-slate-600 text-sm">
                {partner.description}
              </p>
            </div>
          ))}
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold text-slate-900 mb-6">
              Why Partner With Us?
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Handshake className="h-3 w-3 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Mutual Growth</h4>
                  <p className="text-slate-600 text-sm">Expand your community reach while providing enhanced value to your members.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Globe className="h-3 w-3 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Global Network</h4>
                  <p className="text-slate-600 text-sm">Connect with communities worldwide and share knowledge across borders.</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <div className="w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <Users className="h-3 w-3 text-white" />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-900 mb-1">Exclusive Access</h4>
                  <p className="text-slate-600 text-sm">Get early access to new features and have a voice in product development.</p>
                </div>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8 text-center">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
              <Handshake className="h-8 w-8 text-white" />
            </div>
            
            <h3 className="text-2xl font-bold text-slate-900 mb-4">
              Become a Partner
            </h3>
            
            <p className="text-slate-600 mb-6 leading-relaxed">
              Join our growing network of communities and help shape the future of smart investing together.
            </p>
            
            <Button 
              size="lg"
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-6 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
            >
              Partner With Us
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
            
            <p className="text-slate-500 text-sm mt-4">
              No fees • Flexible terms • Mutual benefits
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}