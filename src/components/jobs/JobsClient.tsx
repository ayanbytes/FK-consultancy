"use client";

import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Search, MapPin, Briefcase, Clock } from "lucide-react";
import { Job } from "@/lib/jobs";

export function JobsClient({ initialJobs }: { initialJobs: Job[] }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", "WFH", "Office", "BPO", "Freelance", "International"];

  const filteredJobs = useMemo(() => {
    return initialJobs.filter((job) => {
      const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            job.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = activeCategory === "All" || job.category === activeCategory;
      
      return matchesSearch && matchesCategory;
    });
  }, [initialJobs, searchTerm, activeCategory]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 bg-slate-50">
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Find Your Next Role</h1>
        <p className="text-slate-600 text-lg max-w-2xl mx-auto">
          Explore opportunities across multiple sectors. Filter by category or search by keyword.
        </p>
      </div>

      <div className="mb-10 flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="relative w-full md:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search jobs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl py-3 pl-10 pr-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-brand-green/50 focus:ring-1 focus:ring-brand-green/50 transition-all"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-2 w-full md:w-auto">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                activeCategory === category
                  ? "bg-brand-green text-white shadow-md shadow-brand-green/20"
                  : "bg-white text-slate-600 hover:text-slate-900 hover:bg-slate-50 border border-slate-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <motion.div layout className="min-h-[400px]">
        <AnimatePresence mode="popLayout">
          {filteredJobs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredJobs.map((job) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.2 }}
                  key={job.id}
                  className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col h-full hover:border-brand-green/30 hover:shadow-md transition-all shadow-sm"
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
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20 text-center"
            >
              <div className="h-16 w-16 rounded-full bg-white border border-slate-200 shadow-sm flex items-center justify-center mb-4">
                <Search className="h-8 w-8 text-slate-400" />
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-2">No jobs found</h3>
              <p className="text-slate-500 max-w-sm">
                We couldn't find any roles matching your current filters. Try adjusting your search or category.
              </p>
              <button 
                onClick={() => {
                  setSearchTerm("");
                  setActiveCategory("All");
                }}
                className="mt-6 text-brand-green hover:text-brand-green-hover font-medium underline underline-offset-4"
              >
                Clear all filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}
