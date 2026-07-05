"use client";

import { useState } from "react";
import { ShieldAlert, CheckCircle2, Plus, Trash2, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function CreateJobPage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("WFH");
  const [location, setLocation] = useState("");
  const [type, setType] = useState("Full-time");
  const [salaryRange, setSalaryRange] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [fullDescription, setFullDescription] = useState("");
  const [requirements, setRequirements] = useState([""]);
  
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleAddRequirement = () => {
    setRequirements([...requirements, ""]);
  };

  const handleRequirementChange = (index: number, value: string) => {
    const newReqs = [...requirements];
    newReqs[index] = value;
    setRequirements(newReqs);
  };

  const handleRemoveRequirement = (index: number) => {
    if (requirements.length === 1) return;
    const newReqs = requirements.filter((_, i) => i !== index);
    setRequirements(newReqs);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    
    try {
      const response = await fetch("/api/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          category,
          location,
          type,
          salaryRange,
          shortDescription,
          fullDescription,
          requirements
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to post job");
      }

      setStatus("success");
      // Reset form fields
      setTitle("");
      setLocation("");
      setSalaryRange("");
      setShortDescription("");
      setFullDescription("");
      setRequirements([""]);
      
      // Clear success message and redirect
      setTimeout(() => {
        router.push("/admin");
        router.refresh();
      }, 2000);
      
    } catch (err: any) {
      setStatus("error");
      setErrorMessage(err.message);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 w-full bg-slate-50 min-h-[80vh]">
      <Link href="/admin" className="inline-flex items-center text-slate-500 hover:text-slate-900 transition-colors mb-6">
        <ArrowLeft className="mr-2 h-4 w-4" /> Back to Dashboard
      </Link>
      
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Post New Job</h1>
        <p className="text-slate-600">Fill out the details below to publish a new job.</p>
      </div>

      <div className="bg-amber-50 border-l-4 border-amber-500 p-4 mb-8 rounded-r-xl">
        <div className="flex">
          <div className="flex-shrink-0">
            <ShieldAlert className="h-5 w-5 text-amber-500" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-amber-800">Hosting Limitation Warning</h3>
            <div className="mt-2 text-sm text-amber-700">
              <p>
                Because this writes to a local `jobs.json` file, it works perfectly locally and on VPS servers. However, if deployed on Vercel or Netlify, the job will disappear upon the next deployment because their filesystem is Read-Only.
              </p>
            </div>
          </div>
        </div>
      </div>

      {status === "success" && (
        <div className="bg-emerald-50 border border-emerald-200 p-4 mb-8 rounded-xl flex items-center">
          <CheckCircle2 className="h-6 w-6 text-emerald-500 mr-3 shrink-0" />
          <div>
            <h3 className="font-semibold text-emerald-800">Job Posted Successfully!</h3>
            <p className="text-sm text-emerald-600">
              Redirecting back to dashboard...
            </p>
          </div>
        </div>
      )}

      {status === "error" && (
        <div className="bg-red-50 border border-red-200 p-4 mb-8 rounded-xl">
          <h3 className="font-semibold text-red-800 mb-1">Error</h3>
          <p className="text-sm text-red-600">{errorMessage}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white border border-slate-200 shadow-sm rounded-3xl p-8">
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">Job Title</label>
              <input 
                type="text" 
                required
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-green/50"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">Category</label>
              <select 
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-green/50"
              >
                <option value="WFH">WFH</option>
                <option value="Office">Office</option>
                <option value="BPO">BPO</option>
                <option value="Freelance">Freelance</option>
                <option value="International">International</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">Location</label>
              <input 
                type="text" 
                required
                placeholder="e.g. Gurugram, Remote, New Delhi"
                value={location}
                onChange={e => setLocation(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-green/50"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-900 mb-2">Job Type</label>
              <select 
                value={type}
                onChange={e => setType(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-green/50"
              >
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
                <option value="Freelance">Freelance</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-900 mb-2">Salary Range (Optional)</label>
              <input 
                type="text" 
                placeholder="e.g. ₹20,000 - ₹30,000 / month"
                value={salaryRange}
                onChange={e => setSalaryRange(e.target.value)}
                className="w-full bg-white border border-slate-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-green/50"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">Short Description</label>
            <textarea 
              required
              maxLength={150}
              rows={2}
              placeholder="A brief 1-2 sentence summary for the job card..."
              value={shortDescription}
              onChange={e => setShortDescription(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-green/50 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-2">Full Description</label>
            <textarea 
              required
              rows={5}
              placeholder="The complete job description..."
              value={fullDescription}
              onChange={e => setFullDescription(e.target.value)}
              className="w-full bg-white border border-slate-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-green/50 resize-y"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-900 mb-4">Requirements</label>
            <div className="space-y-3 mb-3">
              {requirements.map((req, index) => (
                <div key={index} className="flex items-start gap-2">
                  <input 
                    type="text" 
                    required
                    placeholder={`Requirement ${index + 1}`}
                    value={req}
                    onChange={e => handleRequirementChange(index, e.target.value)}
                    className="flex-grow bg-white border border-slate-300 rounded-lg py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-green/50"
                  />
                  {requirements.length > 1 && (
                    <button 
                      type="button" 
                      onClick={() => handleRemoveRequirement(index)}
                      className="p-2 text-slate-400 hover:text-red-500 transition-colors bg-slate-50 rounded-lg border border-slate-200"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
            <button 
              type="button" 
              onClick={handleAddRequirement}
              className="inline-flex items-center text-sm font-medium text-brand-green hover:text-brand-green-hover"
            >
              <Plus className="h-4 w-4 mr-1" /> Add Requirement
            </button>
          </div>

          <hr className="border-slate-200" />

          <button 
            type="submit" 
            disabled={status === "loading" || status === "success"}
            className="w-full py-4 bg-brand-green text-white font-bold rounded-xl hover:bg-brand-green-hover transition-all shadow-lg shadow-brand-green/20 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {status === "loading" ? "Posting Job..." : "Post New Job"}
          </button>
        </div>
      </form>
    </div>
  );
}
