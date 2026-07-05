import { getJobById, getJobs } from "@/lib/jobs";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, MapPin, Briefcase, Clock, MessageCircle, CheckCircle2 } from "lucide-react";

export async function generateStaticParams() {
  const jobs = await getJobs();
  return jobs.map((job) => ({
    id: job.id,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const job = await getJobById(resolvedParams.id);
  
  if (!job) {
    return {
      title: "Job Not Found | FK Consultancy",
    };
  }

  return {
    title: `${job.title} | FK Consultancy`,
    description: job.shortDescription,
  };
}

export default async function JobDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const job = await getJobById(resolvedParams.id);

  if (!job) {
    notFound();
  }

  const whatsappMessage = encodeURIComponent(`Hi FK Consultancy, I am interested in the ${job.title} position (ID: ${job.id}). Can we discuss this?`);
  const whatsappLink = `https://wa.me/919873206339?text=${whatsappMessage}`;

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 w-full bg-slate-50">
      <Link href="/jobs" className="inline-flex items-center text-slate-500 hover:text-slate-900 transition-colors mb-8">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Jobs
      </Link>

      <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 shadow-sm">
        <div className="mb-8">
          <div className="flex flex-wrap gap-3 mb-6">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-brand-green/10 text-brand-green">
              {job.category}
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
              {job.type}
            </span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 leading-tight">
            {job.title}
          </h1>
          
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 text-slate-600">
            <div className="flex items-center">
              <MapPin className="h-5 w-5 mr-2 text-slate-400 shrink-0" />
              <span>{job.location}</span>
            </div>
            {job.salaryRange && (
              <div className="flex items-center">
                <Clock className="h-5 w-5 mr-2 text-slate-400 shrink-0" />
                <span>{job.salaryRange}</span>
              </div>
            )}
            <div className="flex items-center">
              <Briefcase className="h-5 w-5 mr-2 text-slate-400 shrink-0" />
              <span>{job.type}</span>
            </div>
          </div>
        </div>

        <hr className="border-slate-200 my-8" />

        <div className="prose max-w-none mb-12">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Job Description</h2>
          <p className="text-slate-600 leading-relaxed mb-8 whitespace-pre-line">
            {job.fullDescription}
          </p>

          <h2 className="text-xl font-semibold text-slate-900 mb-4">Requirements</h2>
          <ul className="space-y-3">
            {job.requirements.map((req, index) => (
              <li key={index} className="flex items-start text-slate-600">
                <CheckCircle2 className="h-5 w-5 text-brand-green mr-3 mt-0.5 shrink-0" />
                <span>{req}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-slate-50 border border-brand-green/20 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-slate-900 mb-2">Interested in this role?</h3>
            <p className="text-slate-600">Send us a message on WhatsApp to apply directly.</p>
          </div>
          <Link 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto inline-flex justify-center items-center px-8 py-4 text-base font-bold text-white bg-brand-green rounded-xl hover:bg-brand-green-hover transition-all hover:scale-105 active:scale-95 shadow-lg shadow-brand-green/20 shrink-0"
          >
            <MessageCircle className="mr-2 h-5 w-5" />
            Apply via WhatsApp
          </Link>
        </div>
      </div>
    </div>
  );
}
