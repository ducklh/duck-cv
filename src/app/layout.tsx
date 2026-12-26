import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const plusJakartaSans = localFont({
  src: "../../public/fonts/plus-jakarta-sans.ttf",
  variable: "--font-display",
  display: "swap",
  weight: "400 800",
});

const beVietnamPro = localFont({
  src: [
    { path: "../../public/fonts/be-vietnam-pro-light.ttf", weight: "300" },
    { path: "../../public/fonts/be-vietnam-pro-regular.ttf", weight: "400" },
    { path: "../../public/fonts/be-vietnam-pro-medium.ttf", weight: "500" },
    { path: "../../public/fonts/be-vietnam-pro-semibold.ttf", weight: "600" },
    { path: "../../public/fonts/be-vietnam-pro-bold.ttf", weight: "700" },
  ],
  variable: "--font-body",
  display: "swap",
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
                  inLanguage: ["vi", "en", "ja"],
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
