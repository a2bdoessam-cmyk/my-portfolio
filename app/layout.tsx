import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://abdulrahman-essam.com"),
  title: {
    default: "Abdulrahman Essam | Data Analyst & BI Specialist",
    template: "%s | Abdulrahman Essam"
  },
  description:
    "Premium portfolio for Abdulrahman Essam, a Data Analyst and Business Intelligence Specialist skilled in Excel, SQL, Python, Power BI, financial analysis, and dashboards.",
  keywords: [
    "Abdulrahman Essam",
    "Data Analyst",
    "Business Intelligence",
    "Power BI",
    "SQL",
    "Python",
    "Excel",
    "Financial Analysis",
    "Dashboard Development"
  ],
  authors: [{ name: "Abdulrahman Essam", url: "https://github.com/a2bdoessam-cmyk" }],
  creator: "Abdulrahman Essam",
  openGraph: {
    title: "Abdulrahman Essam | Data Analyst & BI Specialist",
    description:
      "Analytics, visualization, financial reporting, and intelligent dashboard solutions.",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/abdulrahman-essam.jpg",
        width: 1200,
        height: 630,
        alt: "Abdulrahman Essam portfolio"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Abdulrahman Essam | Data Analyst & BI Specialist",
    description:
      "Data analyst portfolio featuring BI dashboards, financial analysis, Python, SQL, Excel, and Power BI projects."
  }
};

export const viewport: Viewport = {
  themeColor: "#0B0F19",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  );
}
