'use client';

import { 
  BarChart3, 
  Brain, 
  Bell, 
  Shield, 
  Zap, 
  TrendingUp,
  Search,
  PieChart
} from 'lucide-react';

const features = [
  {
    icon: BarChart3,
    title: 'Real-Time Market Data',
    description: 'Live stock prices, charts, and market movements updated every second for informed decision making.',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Brain,
    title: 'AI-Powered Insights',
    description: 'Advanced machine learning algorithms analyze patterns and provide intelligent investment recommendations.',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    icon: Bell,
    title: 'Smart Alerts',
    description: 'Customizable notifications for price movements, news, and market events that matter to your portfolio.',
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    icon: Shield,
    title: 'Portfolio Protection',
    description: 'Risk analysis tools and stop-loss recommendations to help protect your investments from major losses.',
    gradient: 'from-red-500 to-orange-500'
  },
  {
    icon: Search,
    title: 'Advanced Screening',
    description: 'Powerful stock screener with 100+ filters to find investment opportunities matching your criteria.',
    gradient: 'from-indigo-500 to-blue-500'
  },
  {
    icon: PieChart,
    title: 'Portfolio Analytics',
    description: 'Comprehensive performance tracking with detailed analytics and diversification insights.',
    gradient: 'from-teal-500 to-green-500'
  }
];

export default function Features() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Powerful Features
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            Everything you need to make smarter investment decisions, all in one beautifully designed app.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-slate-100 hover:border-slate-200 hover:-translate-y-2"
            >
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-r ${feature.gradient} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="h-7 w-7 text-white" />
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-slate-700 transition-colors">
                {feature.title}
              </h3>
              
              <p className="text-slate-600 leading-relaxed">
                {feature.description}
              </p>
              
              {/* Hover Effect Background */}
              <div className={`absolute inset-0 bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-300`} />
            </div>
          ))}
        </div>
        
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-2 bg-slate-100 rounded-full px-6 py-3">
            <Zap className="h-5 w-5 text-yellow-500" />
            <span className="text-slate-700 font-medium">And many more features coming soon!</span>
          </div>
        </div>
      </div>
    </section>
  );
}