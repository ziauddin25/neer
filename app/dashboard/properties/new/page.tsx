import { Tx } from "@/components/providers";
import { PropertyForm } from "@/components/property-form";

export const dynamic = "force-dynamic";

export default function NewPropertyPage() {
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="text-2xl font-bold"><Tx k="dashboard.newProperty" /></h1>
      <p className="mt-1 text-sm text-muted-foreground">Fill in the details — your listing will be reviewed before publishing.</p>
      <div className="mt-6">
        <PropertyForm />
      </div>
    </div>
  );
}
