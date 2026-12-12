import React, { useState } from 'react';
import { ChevronDown, HelpCircle, PhoneCall } from 'lucide-react';
import { FAQItem } from '../types';
import { trackCallClick } from '../utils/tracking';

interface FAQAccordionProps {
  phoneDisplay: string;
  phoneRaw: string;
}

export const FAQAccordion: React.FC<FAQAccordionProps> = ({ phoneDisplay, phoneRaw }) => {
  const [openIds, setOpenIds] = useState<string[]>(['faq-1', 'faq-2']);

  const toggleFAQ = (id: string) => {
    setOpenIds(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  const faqs: FAQItem[] = [
    {
      id: 'faq-1',
      category: 'Response Time',
      question: 'How fast can an Apex tow truck arrive at my location?',
      answer: 'Our average arrival time in the Austin metro area is 18 minutes. We have trucks staged across major highway corridors (I-35, MoPac/Loop 1, US-183, Hwy 71, and SH-130). When you call or submit an emergency request, our GPS dispatch routes the closest truck immediately.',
    },
    {
      id: 'faq-2',
      category: 'Pricing',
      question: 'How much does a tow cost, and are there hidden fees?',
      answer: 'We operate with 100% upfront pricing. Before any truck rolls, our dispatcher provides a firm quote based on your vehicle type, hookup, and exact mileage. There are zero surprise gate fees, after-hours surcharges, or hidden credit card fees.',
    },
    {
      id: 'faq-3',
      category: 'Insurance',
      question: 'Will my auto insurance or motor club cover the tow?',
      answer: 'Yes. Most comprehensive auto insurance policies (State Farm, Geico, Progressive, Allstate, USAA, AAA, etc.) include roadside assistance coverage. We provide immediate itemized digital receipts with all necessary TDLR codes for simple 1-click reimbursement.',
    },
    {
      id: 'faq-4',
      category: 'Response Time',
      question: 'What information do I need to give the dispatcher?',
      answer: 'All we need is: 1) Your approximate location, nearest cross streets, or GPS pin, 2) Your vehicle\'s year, make, and model, 3) The issue (e.g. engine stall, flat tire, lockout, accident), and 4) Where you\'d like the vehicle taken.',
    },
    {
      id: 'faq-5',
      category: 'Equipment',
      question: 'Can you safely tow low-clearance, all-wheel-drive (AWD), or electric vehicles (EV)?',
      answer: 'Absolutely. We utilize modern rollback flatbeds equipped with soft nylon rim-straps and low-angle aluminum approach ramps designed specifically for Tesla, Rivian, BMW, Porsche, lowered sports cars, and AWD systems without drivetrain damage.',
    },
    {
      id: 'faq-6',
      category: 'Pricing',
      question: 'What payment methods do you accept roadside?',
      answer: 'All drivers carry secure mobile payment terminals accepting Visa, MasterCard, American Express, Discover, Apple Pay, Google Pay, and commercial fleet cards. Digital receipts are sent via SMS or email instantly.',
    },
    {
      id: 'faq-7',
      category: 'Equipment',
      question: 'Can I ride along in the tow truck cab to the drop-off location?',
      answer: 'Yes! Our commercial truck cabs are clean, air-conditioned, and equipped with passenger seating so you do not have to call a separate rideshare while your car is transported to the repair shop or your home.',
    },
  ];

  return (
    <section id="faq" className="py-16 lg:py-24 bg-[#0D0F12] relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-14 space-y-3">
          <span className="text-xs font-heading font-bold uppercase tracking-wider text-[#FFB400] flex items-center justify-center gap-1.5">
            <HelpCircle className="w-4 h-4 text-[#FFB400]" />
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-black text-white tracking-tight">
            EVERYTHING YOU NEED TO KNOW ABOUT EMERGENCY TOWING
          </h2>
          <p className="text-sm sm:text-base text-slate-300">
            Got an urgent question? Check our common answers below or give our 24/7 dispatch desk a quick call.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {faqs.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            return (
              <div
                key={faq.id}
                className="bg-[#141820] border border-white/10 rounded-xl overflow-hidden transition-colors hover:border-white/20"
              >
                <button
                  type="button"
                  onClick={() => toggleFAQ(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 focus:outline-none focus-visible:bg-white/5 cursor-pointer"
                >
                  <span className="font-heading font-bold text-base sm:text-lg text-white tracking-wide">
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-[#FFB400] shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180 bg-[#FFB400]/20' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-white/5">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Still have questions banner */}
        <div className="mt-12 text-center p-6 bg-[#13171F] border border-white/10 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="font-heading font-bold text-white text-base">
              HAVE A SPECIAL VEHICLE OR LONG-DISTANCE INQUIRY?
            </h4>
            <p className="text-xs text-slate-400">
              Speak with a human dispatcher right now — no wait time.
            </p>
          </div>
          <a
            href={`tel:${phoneRaw}`}
            onClick={() => trackCallClick('faq_call_desk', phoneDisplay)}
            className="px-5 py-2.5 bg-[#E5322D] hover:bg-[#C92420] text-white font-heading font-bold text-xs tracking-wider rounded-lg flex items-center gap-2 whitespace-nowrap transition-transform hover:scale-105"
          >
            <PhoneCall className="w-3.5 h-3.5 fill-current" />
            <span>CALL {phoneDisplay}</span>
          </a>
        </div>

      </div>
    </section>
  );
};
