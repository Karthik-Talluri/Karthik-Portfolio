import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Karthik Talluri | Portfolio",
  description:
    "Personal portfolio of Karthik Talluri — B.Tech Electronics and Communication Engineering (AI & ML Specialisation) at VEL Tech University.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased dark">
      <body className="min-h-full flex flex-col bg-[#070709] text-[#f4f4f6]">
        {children}
      </body>
    </html>
  );
}
