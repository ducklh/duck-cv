import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Be_Vietnam_Pro } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

const beVietnamPro = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  variable: "--font-body",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Lê Hồng Đức - Software Developer & Technical Team Lead",
  description: "Personal portfolio and resume website showcasing my skills, experience, and projects in software development, system optimization, and team leadership.",
  keywords: ["software developer", "technical team lead", "Java", "Spring Boot", "system optimization", "portfolio", "resume", "web development"],
  authors: [{ name: "Lê Hồng Đức" }],
  openGraph: {
    title: "Lê Hồng Đức - Software Developer & Technical Team Lead",
    description: "Personal portfolio and resume website showcasing my skills, experience, and projects in software development, system optimization, and team leadership.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`scroll-smooth ${plusJakartaSans.variable} ${beVietnamPro.variable}`}
    >
      <body className={`${beVietnamPro.className} antialiased`}>
        {children}
      </body>
    </html>
  );
}
