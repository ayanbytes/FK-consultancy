import { ShieldCheck, Target, Users } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "About Us | FK Consultancy",
  description: "Learn about FK Consultancy, our founder Fazil Khan, and our mission to connect talent with the right opportunities.",
};

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">
            More Than Just a Job Portal.
          </h1>
          <p className="text-xl text-slate-600 mb-8 leading-relaxed">
            Founded by Fazil Khan, FK Consultancy is a trusted employment agency based in New Delhi. We believe in building careers, not just filling vacancies.
          </p>
          
          <div className="space-y-6">
            <div className="flex items-start">
              <div className="flex-shrink-0 mt-1">
                <ShieldCheck className="h-6 w-6 text-brand-green" />
              </div>
              <div className="ml-4">
                <h3 className="text-xl font-semibold text-slate-900">Trust & Transparency</h3>
                <p className="mt-2 text-slate-600">No hidden fees, no fake promises. We connect you directly with verified employers across India and internationally.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="flex-shrink-0 mt-1">
                <Target className="h-6 w-6 text-brand-green" />
              </div>
              <div className="ml-4">
                <h3 className="text-xl font-semibold text-slate-900">Targeted Matching</h3>
                <p className="mt-2 text-slate-600">Whether you need a WFH setup or an office environment in a BPO, we match your skills with the right company culture.</p>
              </div>
            </div>
            
            <div className="flex items-start">
              <div className="flex-shrink-0 mt-1">
                <Users className="h-6 w-6 text-brand-green" />
              </div>
              <div className="ml-4">
                <h3 className="text-xl font-semibold text-slate-900">Continuous Support</h3>
                <p className="mt-2 text-slate-600">From resume building to interview preparation, we are with you at every step of your career journey.</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="relative">
          <div className="absolute inset-0 bg-brand-green/10 rounded-3xl blur-3xl transform -rotate-6"></div>
          <div className="bg-white border border-slate-200 shadow-xl p-8 rounded-3xl relative z-10">
            <h2 className="text-2xl font-bold text-slate-900 mb-4">A Note from the Founder</h2>
            <div className="prose">
              <p className="text-slate-600 italic">
                "Finding the right job can be overwhelming. At FK Consultancy, my goal is to simplify this process. We don't use automated bots to screen you out; we personally review profiles and fight for our candidates. Your success is our reputation."
              </p>
              <p className="text-brand-green font-semibold mt-6">— Fazil Khan</p>
            </div>
            
            <div className="mt-10 p-6 bg-slate-50 rounded-2xl border border-slate-100">
              <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Our Track Record</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <div className="text-3xl font-bold text-slate-900">5+</div>
                  <div className="text-sm text-slate-500">Industries Served</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-slate-900">5</div>
                  <div className="text-sm text-slate-500">Years Active</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
