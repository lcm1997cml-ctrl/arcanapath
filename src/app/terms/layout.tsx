import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "服務條款",
  description: "塔羅安卡服務條款。",
  alternates: { canonical: "/terms" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
