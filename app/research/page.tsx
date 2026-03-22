export const dynamic = "force-dynamic";

import ResearchClient from "@/components/ResearchClient";
import { createSupabaseServerClient } from "@/lib/supabaseServer";
import { redirect } from "next/navigation";

export default async function ResearchPage() {
  const supabase = createSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login");

  return <ResearchClient />;
}
