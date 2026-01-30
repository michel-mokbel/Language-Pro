import { Metadata } from "next";
import { redirect } from "next/navigation";
import { getLocale } from "next-intl/server";
import { getIsAdmin } from "@/lib/admin";
import { AdminClient } from "./admin-client";

export const metadata: Metadata = {
  title: "Admin",
  description: "Admin page for Language Pro",
};

const AdminPage = async () => {
  const isAdmin = await getIsAdmin();
  if (!isAdmin) redirect(`/${await getLocale()}`);

  return (
    <div>
      <AdminClient />
    </div>
  );
};

export default AdminPage;
