"use client";

import { motion } from "framer-motion";
import { CheckCircle2, MessageSquare, Send } from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      title: "Find Your Match",
      description: "Browse our curated list of opportunities across various sectors.",
      icon: <CheckCircle2 className="h-8 w-8 text-brand-green" />,
    },
    {
      title: "Message on WhatsApp",
      description: "No long forms. Just click 'WhatsApp Us' and chat with our team.",
      icon: <MessageSquare className="h-8 w-8 text-brand-green" />,
    },
    {
      title: "Get Placed",
      description: "We'll guide you through the interview and onboarding process.",
      icon: <Send className="h-8 w-8 text-brand-green" />,
    },
  ];

  return (
    <section className="py-24 relative overflow-hidden bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-slate-900 mb-4"
          >
            How It Works
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            A simple, transparent process to get you hired faster.
          </motion.p>
        </div>

        <div className="relative">
          {/* Connecting line */}
          <div className="hidden md:block absolute top-12 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-transparent via-brand-green/30 to-transparent"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative text-center"
              >
                <div className="mx-auto h-24 w-24 rounded-full bg-white border-2 border-brand-green/30 flex items-center justify-center mb-6 relative z-10 shadow-sm">
                  <div className="absolute inset-2 rounded-full bg-brand-green/10 animate-ping opacity-20"></div>
                  {step.icon}
                </div>
                <div className="absolute top-0 right-0 -mr-4 -mt-4 text-8xl font-bold text-slate-900/5 pointer-events-none select-none">
                  {index + 1}
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-3">{step.title}</h3>
                <p className="text-slate-600 leading-relaxed max-w-xs mx-auto">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
