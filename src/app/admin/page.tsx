import Link from "next/link";
import { Plus, Edit2, MapPin, Briefcase } from "lucide-react";
import { getJobs } from "@/lib/jobs";
import { DeleteButton } from "@/components/admin/DeleteButton";

export default async function AdminDashboard() {
  const jobs = await getJobs();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 w-full bg-slate-50 min-h-[80vh]">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Admin Dashboard</h1>
          <p className="text-slate-600">Manage your job postings here.</p>
        </div>
        <Link 
          href="/admin/create" 
          className="inline-flex items-center px-6 py-3 bg-brand-green text-white font-semibold rounded-xl hover:bg-brand-green-hover transition-colors shadow-lg shadow-brand-green/20 shrink-0"
        >
          <Plus className="mr-2 h-5 w-5" />
          Create New Job
        </Link>
      </div>

      <div className="bg-white border border-slate-200 shadow-sm rounded-3xl overflow-hidden">
        {jobs.length === 0 ? (
          <div className="p-12 text-center text-slate-500">
            No jobs posted yet. Click "Create New Job" to get started.
          </div>
        ) : (
          <ul className="divide-y divide-slate-200">
            {jobs.map((job) => (
              <li key={job.id} className="p-6 hover:bg-slate-50 transition-colors flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-brand-green/10 text-brand-green">
                      {job.category}
                    </span>
                    <h3 className="text-xl font-bold text-slate-900">{job.title}</h3>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1 shrink-0" />
                      {job.location}
                    </div>
                    <div className="flex items-center">
                      <Briefcase className="h-4 w-4 mr-1 shrink-0" />
                      {job.type}
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <Link 
                    href={`/admin/edit/${job.id}`}
                    className="p-2 text-slate-400 hover:text-brand-green hover:bg-brand-green/10 rounded-lg transition-colors"
                    title="Edit Job"
                  >
                    <Edit2 className="h-5 w-5" />
                  </Link>
                  <DeleteButton id={job.id} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
