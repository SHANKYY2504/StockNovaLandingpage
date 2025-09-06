'use client';

import { TrendingUp, Users, Target, Award } from 'lucide-react';

export default function About() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
              About <span className="text-blue-600">StockNova</span>
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed">
              Empowering individual investors with institutional-grade market intelligence and AI-driven insights.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Our Story</h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                Born from the frustration of complex trading platforms and scattered market information, 
                StockNova was created to democratize access to sophisticated stock market analysis. 
                We believe every investor deserves clear, actionable insights without the complexity.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Our mission is simple: make smart investing accessible to everyone, from beginners 
                taking their first steps to experienced traders seeking better tools.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                <TrendingUp className="h-8 w-8 text-green-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-slate-900">50K+</div>
                <div className="text-slate-600 text-sm">Active Users</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                <Users className="h-8 w-8 text-blue-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-slate-900">1M+</div>
                <div className="text-slate-600 text-sm">Analyses Made</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                <Target className="h-8 w-8 text-purple-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-slate-900">95%</div>
                <div className="text-slate-600 text-sm">Accuracy Rate</div>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                <Award className="h-8 w-8 text-orange-600 mx-auto mb-3" />
                <div className="text-2xl font-bold text-slate-900">4.8★</div>
                <div className="text-slate-600 text-sm">User Rating</div>
              </div>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Why We Built StockNova</h3>
            <p className="text-slate-700 text-lg leading-relaxed max-w-3xl mx-auto">
              "We experienced firsthand the challenges of navigating complex market data and wanted to create 
              a solution that puts the power of informed decision-making directly in your hands. StockNova is 
              the app we wish we had when we started our investment journey."
            </p>
            <div className="mt-6 flex items-center justify-center gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-bold">
                SN
              </div>
              <div className="text-left">
                <div className="font-semibold text-slate-900">StockNova Team</div>
                <div className="text-slate-600 text-sm">Founders & Developers</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}