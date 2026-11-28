import "./globals.css";
import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import Shell from "@/components/Shell";
const font = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font" });
export const metadata: Metadata = { title: "TripTrove — Perencana Perjalanan", description: "Ubah inspirasi tempat menjadi itinerary kolaboratif." };
export default function Root({ children }: { children: React.ReactNode }) {
  return <html lang="id"><body className={font.variable}><Shell>{children}</Shell></body></html>;
}
