"use client";

import { motion } from "framer-motion";
import { Briefcase, FileText, Globe, GraduationCap } from "lucide-react";

export function Services() {
  const services = [
    {
      title: "Daily Job Updates",
      description: "Get the latest WFH and Office job openings delivered straight to you.",
      icon: <Briefcase className="h-6 w-6 text-brand-green" />,
    },
    {
      title: "Interview & Resume Support",
      description: "Stand out from the crowd with expert resume optimization and interview prep.",
      icon: <FileText className="h-6 w-6 text-brand-green" />,
    },
    {
      title: "Freelance Projects",
      description: "Find flexible freelance opportunities with streamlined onboarding.",
      icon: <Globe className="h-6 w-6 text-brand-green" />,
    },
    {
      title: "Expert Placement Guidance",
      description: "Navigate your career path with insights from industry professionals.",
      icon: <GraduationCap className="h-6 w-6 text-brand-green" />,
    },
  ];

  return (
    <section className="py-24 relative bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-bold text-slate-900 mb-4"
          >
            What We Offer
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-slate-600 max-w-2xl mx-auto"
          >
            We go beyond just listing jobs. We partner with you to accelerate your career.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 + 0.2 }}
              whileHover={{ y: -5 }}
              className="group p-8 rounded-2xl bg-white border border-slate-200 hover:border-brand-green/50 transition-all hover:shadow-md"
            >
              <div className="h-12 w-12 rounded-full bg-brand-green/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">{service.title}</h3>
              <p className="text-slate-600 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
