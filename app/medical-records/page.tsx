export const dynamic = "force-dynamic";

import MedicalRecordsClient from "@/components/MedicalRecordsClient";
import { createSupabaseServerClient } from "@/lib/supabaseServer";
import { redirect } from "next/navigation";

export default async function MedicalRecordsPage() {
  const supabase = createSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login");

  return <MedicalRecordsClient />;
}
