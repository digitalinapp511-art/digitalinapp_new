import { redirect } from "next/navigation";
import { getAdminSession } from "@/server/auth/session";
import { getDbStatus } from "@/server/db/connect";
import {
  getSiteSettings,
  listLeads,
  listPortfolio,
  listSeoConfigs,
  listServices,
} from "@/server/repositories/cmsRepository";
import AdminDashboardClient from "@/components/admin/AdminDashboardClient";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin Dashboard | Digital In App",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  const [leads, services, portfolio, seo, settings] = await Promise.all([
    listLeads(),
    listServices({ includeInactive: true }),
    listPortfolio({ includeUnpublished: true }),
    listSeoConfigs(),
    getSiteSettings(),
  ]);

  const dbStatus = getDbStatus();

  return (
    <AdminDashboardClient
      user={session}
      dbMode={dbStatus.mode}
      initialLeads={leads}
      initialServices={services}
      initialPortfolio={portfolio}
      initialSeo={seo}
      initialSettings={settings}
    />
  );
}
