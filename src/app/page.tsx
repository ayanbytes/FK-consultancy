import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { Services } from "@/components/home/Services";
import { JobPreview } from "@/components/home/JobPreview";
import { HowItWorks } from "@/components/home/HowItWorks";
import { CTA } from "@/components/home/CTA";
import { getJobs } from "@/lib/jobs";

export default async function Home() {
  const jobs = await getJobs();

  return (
    <>
      <Hero />
      <Stats />
      <Services />
      <JobPreview jobs={jobs} />
      <HowItWorks />
      <CTA />
    </>
  );
}
