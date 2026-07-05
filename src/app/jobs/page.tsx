import { JobsClient } from "@/components/jobs/JobsClient";
import { getJobs } from "@/lib/jobs";

export const metadata = {
  title: "Browse Jobs | FK Consultancy",
  description: "Find the best Work From Home, Office, BPO, Freelance, and International jobs with FK Consultancy.",
};

export default async function JobsPage() {
  const jobs = await getJobs();

  return (
    <div className="flex-grow flex flex-col">
      <JobsClient initialJobs={jobs} />
    </div>
  );
}
