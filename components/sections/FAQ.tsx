'use client';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { HelpCircle } from 'lucide-react';

const faqs = [
  {
    question: 'What is Stocknova?',
    answer: 'Stocknova is a skill-based prediction platform where users forecast the opening and closing prices of major Indian indices like Nifty, Sensex, and Bank Nifty to win cash prizes'
  },
  {
    question: 'Is it safe to add money to Stocknova?',
    answer: 'Yes, Stocknova uses secure payment gateways and encrypted transactions to ensure your money is safe. We also offer free contests to help you get started.'
  },
  {
    question: 'How are Stocknova points calculated?',
    answer: 'Points are based on the accuracy of your predictions. The closer your predicted values are to the actual market data, the higher your score. Rankings are based on total points.'
  },
  {
    question: 'When do I get my winnings?',
    answer: 'Winners are declared shortly after the market closes and actual values are published. Winnings are credited to your Stocknova wallet, and you can withdraw anytime to your bank account'
  },
  {
    question: 'How do I use a Stocknova coupon or bonus code?',
    answer: 'You can enter your coupon code while joining paid contests. The applicable bonus will be automatically deducted from the entry fee.'
  },
 
];

export default function FAQ() {
  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <HelpCircle className="h-8 w-8 text-white" />
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            Frequently Asked Questions
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Everything you need to know about StockNova. Can't find what you're looking for? Contact our support team.
          </p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem 
                key={index} 
                value={`item-${index}`}
                className="bg-white rounded-xl shadow-sm border border-slate-200 px-6"
              >
                <AccordionTrigger className="text-left py-6 hover:no-underline">
                  <span className="text-lg font-semibold text-slate-900 pr-4">
                    {faq.question}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-6">
                  <p className="text-slate-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 inline-block">
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                Still have questions?
              </h3>
              <p className="text-slate-600 mb-4">
                Our support team is here to help you get the most out of StockNova.
              </p>
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                Contact Support
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}