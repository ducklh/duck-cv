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
  metadataBase: new URL("https://duclh.io.vn"),
  title: "Lê Hồng Đức | Software Engineer & System Designer",
  description: "Personal engineering portfolio of Lê Hồng Đức — software engineering, backend development, system architecture, technical leadership, infrastructure, and AI integration.",
  keywords: ["Lê Hồng Đức", "Le Hong Duc", "software engineer", "backend developer", "system architect", "technical lead", "Java", "Spring Boot"],
  authors: [{ name: "Lê Hồng Đức" }],
  creator: "Lê Hồng Đức",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Lê Hồng Đức | Software Engineer & System Designer",
    description: "Engineer by Profession. Builder by Passion.",
    type: "website",
    locale: "vi_VN",
    url: "https://duclh.io.vn",
    siteName: "Lê Hồng Đức",
  },
  twitter: {
    card: "summary",
    title: "Lê Hồng Đức | Software Engineer",
    description: "Engineer by Profession. Builder by Passion.",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "Person",
                  name: "Lê Hồng Đức",
                  alternateName: "Le Hong Duc",
                  url: "https://duclh.io.vn",
                  jobTitle: "Software Engineer",
                  address: {
                    "@type": "PostalAddress",
                    addressLocality: "Da Nang",
                    addressCountry: "VN",
                  },
                  sameAs: [
                    "https://github.com/ducklh",
                    "https://linkedin.com/in/duclehong",
                  ],
                },
                {
                  "@type": "WebSite",
                  name: "Lê Hồng Đức",
                  url: "https://duclh.io.vn",
                  inLanguage: ["vi", "en"],
                },
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
