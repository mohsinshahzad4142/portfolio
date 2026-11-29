import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin Dashboard | Mohsin Shahzad",
  robots: {
    index: false,
    follow: false,
  },
};
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* Client Navbar automatically bypassed in isolated admin layout */}
      <main>{children}</main>
    </div>
  );
}