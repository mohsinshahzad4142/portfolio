"use client";

import Header from "@/components/Header";
import { usePathname } from "next/navigation";

export default function ClientHeaderWrapper() {
  const pathname = usePathname();
  if (pathname && pathname.startsWith("/admin")) {
    return null;
  }
  return <Header />;
}