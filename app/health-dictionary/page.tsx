export const dynamic = "force-dynamic";

import HealthDictionaryClient from "@/components/HealthDictionaryClient";
import { createSupabaseServerClient } from "@/lib/supabaseServer";
import { redirect } from "next/navigation";

export default async function HealthDictionaryPage() {
  const supabase = createSupabaseServerClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  if (!user) redirect("/auth/login");

  return <HealthDictionaryClient />;
}
