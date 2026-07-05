import { getJobById } from "@/lib/jobs";
import { notFound } from "next/navigation";
import { EditJobForm } from "@/components/admin/EditJobForm";

export default async function EditJobPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const job = await getJobById(resolvedParams.id);

  if (!job) {
    notFound();
  }

  return <EditJobForm job={job} />;
}
