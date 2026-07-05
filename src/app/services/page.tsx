import { FileText, MessageCircle, PlayCircle, Users } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Career Services | FK Consultancy",
  description: "Expert resume building, interview preparation, and career guidance services.",
};

export default function ServicesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Elevate Your Career</h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">
          We don't just find you jobs; we make sure you are ready to win them. Explore our specialized career support services.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        <div className="bg-white border border-slate-200 p-8 rounded-3xl hover:border-brand-green/30 transition-all shadow-sm hover:shadow-md">
          <div className="h-14 w-14 bg-brand-green/10 rounded-2xl flex items-center justify-center mb-6">
            <FileText className="h-7 w-7 text-brand-green" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Resume Optimization</h2>
          <p className="text-slate-600 mb-6 leading-relaxed">
            Your resume is your first impression. Our experts will restructure, format, and highlight your skills to ensure you pass ATS (Applicant Tracking Systems) and catch the recruiter's eye.
          </p>
          <ul className="space-y-2 mb-8 text-slate-600">
            <li className="flex items-center">
              <div className="h-1.5 w-1.5 bg-brand-green rounded-full mr-2"></div>
              ATS-friendly formatting
            </li>
            <li className="flex items-center">
              <div className="h-1.5 w-1.5 bg-brand-green rounded-full mr-2"></div>
              Keyword optimization
            </li>
            <li className="flex items-center">
              <div className="h-1.5 w-1.5 bg-brand-green rounded-full mr-2"></div>
              Cover letter drafting
            </li>
          </ul>
        </div>

        <div className="bg-white border border-slate-200 p-8 rounded-3xl hover:border-brand-green/30 transition-all shadow-sm hover:shadow-md">
          <div className="h-14 w-14 bg-brand-green/10 rounded-2xl flex items-center justify-center mb-6">
            <PlayCircle className="h-7 w-7 text-brand-green" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 mb-4">Interview Preparation</h2>
          <p className="text-slate-600 mb-6 leading-relaxed">
            Walk into your interview with confidence. We conduct mock interviews, provide feedback on your body language, and help you craft compelling answers to tough questions.
          </p>
          <ul className="space-y-2 mb-8 text-slate-600">
            <li className="flex items-center">
              <div className="h-1.5 w-1.5 bg-brand-green rounded-full mr-2"></div>
              1-on-1 mock interviews
            </li>
            <li className="flex items-center">
              <div className="h-1.5 w-1.5 bg-brand-green rounded-full mr-2"></div>
              Industry-specific question prep
            </li>
            <li className="flex items-center">
              <div className="h-1.5 w-1.5 bg-brand-green rounded-full mr-2"></div>
              Salary negotiation tips
            </li>
          </ul>
        </div>
      </div>

      <div className="bg-white border border-slate-200 shadow-xl rounded-3xl p-8 md:p-12 text-center max-w-4xl mx-auto relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-brand-green/10 blur-3xl rounded-full"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-brand-green/10 blur-3xl rounded-full"></div>
        
        <h2 className="text-3xl font-bold text-slate-900 mb-4 relative z-10">Need Career Guidance?</h2>
        <p className="text-slate-600 mb-8 max-w-xl mx-auto relative z-10">
          Not sure which path to take? Connect with our experts for a personalized career consultation.
        </p>
        <Link 
          href="https://wa.me/919873206339?text=Hi,%20I%20would%20like%20to%20know%20more%20about%20your%20Career%20Services."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-8 py-4 bg-brand-green text-white font-bold rounded-xl hover:bg-emerald-500 transition-colors relative z-10 shadow-lg shadow-brand-green/20"
        >
          <MessageCircle className="mr-2 h-5 w-5" />
          Request a Consultation
        </Link>
      </div>
    </div>
  );
}
