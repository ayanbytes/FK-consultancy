"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";

export function Hero() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section 
      className="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32 bg-slate-900 bg-[url('/hero-office.png')] bg-cover bg-center bg-no-repeat bg-fixed"
    >
      {/* Dark overlay to ensure text readability */}
      <div className="absolute inset-0 bg-slate-900/80 backdrop-blur-[2px]"></div>
      
      {/* Green glow accent */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[600px] opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-brand-green/40 to-transparent blur-3xl rounded-full scale-150 transform -translate-y-1/2"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-4xl mx-auto"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center rounded-full px-3 py-1 text-sm font-medium text-emerald-400 bg-emerald-400/10 mb-8 border border-emerald-400/20 backdrop-blur-md">
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 mr-2 animate-pulse"></span>
            New Job Postings Daily
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight">
            Connecting Top Talent With <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-200">Exceptional Opportunities</span>
          </motion.h1>
          
          <motion.p variants={itemVariants} className="text-xl md:text-2xl text-slate-300 mb-10 max-w-2xl mx-auto">
            Find the perfect Work From Home, Office, BPO, or Freelance opportunity. We connect you directly with top employers.
          </motion.p>
          
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link 
              href="/jobs" 
              className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-4 text-base font-semibold text-slate-900 bg-white border border-transparent rounded-full hover:bg-slate-100 transition-all hover:scale-105 active:scale-95 shadow-sm"
            >
              Browse Jobs
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link 
              href="https://wa.me/919873206339" 
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex justify-center items-center px-8 py-4 text-base font-semibold text-white bg-brand-green border border-transparent rounded-full hover:bg-brand-green-hover transition-all hover:scale-105 active:scale-95 shadow-lg shadow-brand-green/20"
            >
              <MessageCircle className="mr-2 h-5 w-5" />
              Get Career Support
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
