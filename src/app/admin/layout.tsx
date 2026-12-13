import { Suspense } from "react";
import type { Metadata } from "next";
import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/cms/auth";
import { SITE_ADMIN } from "@/lib/cms/collections";

export const metadata: Metadata = {
  title: `Admin · ${SITE_ADMIN.name}`,
  robots: { index: false, follow: false },
};

// Everything here depends on the signed-in user, so it streams at request
// time inside Suspense (required with Cache Components).
async function AdminFrame({ children }: { children: React.ReactNode }) {
  const { supabase, user } = await requireAdmin();
  const { count } = await supabase.from("submissions").select("id", { count: "exact", head: true }).eq("status", "new");
  return (
    <AdminShell userEmail={user.email ?? ""} newSubmissions={count ?? 0}>
      {children}
    </AdminShell>
  );
}

function AdminSkeleton() {
  return (
    <div className="flex min-h-screen bg-[#f5f6f8]">
      <div className="hidden w-64 shrink-0 lg:block" style={{ background: SITE_ADMIN.sidebar }} />
      <div className="flex-1 p-8">
        <div className="h-8 w-56 animate-pulse rounded-lg bg-slate-200" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }, (_, i) => (
            <div key={i} className="h-24 animate-pulse rounded-2xl bg-white" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <AdminFrame>{children}</AdminFrame>
    </Suspense>
  );
}
