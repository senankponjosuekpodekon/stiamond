import { requireAdminPage } from "@/lib/authz";
import { TestimonialsManager } from "./testimonials-manager";

export const runtime = "nodejs";

export default async function AdminTestimonialsPage() {
  await requireAdminPage();

  return (
    <div className="p-8">
      <TestimonialsManager />
    </div>
  );
}
