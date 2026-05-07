import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "JobPostIQ – Track Which Job Posting Phrases Get More Applicants",
  description: "Analyze LinkedIn job posts to identify which keywords, phrases, and formats drive higher application rates and quality candidates."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="0275b531-4956-48ea-8661-45dcadebe9cd"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">
        {children}
      </body>
    </html>
  );
}
