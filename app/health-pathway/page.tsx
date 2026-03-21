export const dynamic = "force-dynamic";

import HealthPathwayClient from "@/components/HealthPathwayClient";
import { createSupabaseServerClient } from "@/lib/supabaseServer";
import { redirect } from "next/navigation";

export default async function HealthPathwayPage() {
  const supabase = createSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login");

  return <HealthPathwayClient />;
}
