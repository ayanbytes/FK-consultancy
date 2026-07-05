"use client";

import { motion, Variants } from "framer-motion";
import Link from "next/link";
import { ArrowRight, MapPin, Briefcase, Clock } from "lucide-react";
import { Job } from "@/lib/jobs";

export function JobPreview({ jobs }: { jobs: Job[] }) {
  const displayJobs = jobs.slice(0, 3);

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <section className="py-24 bg-white border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-3xl md:text-5xl font-bold text-slate-900 mb-4"
            >
              Latest Opportunities
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-slate-600 text-lg max-w-2xl"
            >
              Discover hand-picked roles matched to your skills.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="mt-6 md:mt-0"
          >
            <Link href="/jobs" className="inline-flex items-center text-brand-green hover:text-brand-green-hover font-semibold transition-colors">
              View All Jobs <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </motion.div>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {displayJobs.map((job) => (
            <motion.div 
              key={job.id} 
              variants={itemVariants}
              whileHover={{ y: -5 }}
              className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col h-full hover:border-brand-green/30 hover:shadow-lg transition-all shadow-sm"
            >
              <div className="mb-4">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-medium bg-brand-green/10 text-brand-green mb-4">
                  {job.category}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mb-2 line-clamp-2">{job.title}</h3>
                <p className="text-sm text-slate-600 line-clamp-2">{job.shortDescription}</p>
              </div>
              
              <div className="mt-auto space-y-3 mb-6">
                <div className="flex items-center text-sm text-slate-500">
                  <MapPin className="h-4 w-4 mr-2 text-slate-400 shrink-0" />
                  <span className="truncate">{job.location}</span>
                </div>
                <div className="flex items-center text-sm text-slate-500">
                  <Briefcase className="h-4 w-4 mr-2 text-slate-400 shrink-0" />
                  <span className="truncate">{job.type}</span>
                </div>
                {job.salaryRange && (
                  <div className="flex items-center text-sm text-slate-500">
                    <Clock className="h-4 w-4 mr-2 text-slate-400 shrink-0" />
                    <span className="truncate">{job.salaryRange}</span>
                  </div>
                )}
              </div>

              <Link 
                href={`/jobs/${job.id}`}
                className="w-full text-center px-4 py-3 rounded-xl bg-slate-50 text-slate-900 border border-slate-200 hover:bg-brand-green hover:border-brand-green hover:text-white transition-colors font-medium mt-auto"
              >
                View Details
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
