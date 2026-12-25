import { Tx } from "@/components/providers";
import { RequirementForm } from "@/components/requirement-form";

export const dynamic = "force-dynamic";

export default function NewRequirementPage() {
  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="text-2xl font-bold"><Tx k="dashboard.newRequirement" /></h1>
      <p className="mt-1 text-sm text-muted-foreground">Tell owners what home you need — responses stay private.</p>
      <div className="mt-6">
        <RequirementForm />
      </div>
    </div>
  );
}
