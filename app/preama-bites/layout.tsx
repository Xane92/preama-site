import type { Metadata } from "next";
export const metadata: Metadata = { title: "Preama Bites" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
