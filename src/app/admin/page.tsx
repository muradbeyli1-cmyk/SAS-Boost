import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { Container, Badge } from "@/components/ui";
import AdminLogin from "@/components/AdminLogin";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Admin girişi",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  if (await isAdmin()) redirect("/admin/panel");

  return (
    <Container className="py-16">
      <div className="mx-auto max-w-md">
        <Badge>Administrasiya</Badge>
        <div className="mt-5">
          <AdminLogin />
        </div>
      </div>
    </Container>
  );
}
