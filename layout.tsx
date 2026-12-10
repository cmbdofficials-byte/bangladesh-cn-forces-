import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Bangladesh CN Forces | Community & Security Services",
  description: "Bangladesh CN Forces — পরিচিতি, সেবা, নীতিমালা ও যোগাযোগ।",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="bn"><body>{children}</body></html>;
}
