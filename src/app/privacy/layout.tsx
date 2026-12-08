import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "私隱政策",
  description: "塔羅安卡私隱政策。",
  alternates: { canonical: "/privacy" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
