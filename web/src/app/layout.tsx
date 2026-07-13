import type { Metadata } from "next";
import { Google_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";

const googleSans = Google_Sans({
  variable: "--ff-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--ff-mono",
  subsets: ["latin"],
  display: "swap",
});

const SITE = "https://tardigradeagent.dev";

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: {
    default: "tardigrade — reads your failed Nextflow run and tells you why",
    template: "%s · tardigrade-agent",
  },
  description:
    "An agent that reads your Nextflow run's logs, diagnoses which process died and why — OOM, walltime, bad container — and patches nextflow.config. Any scheduler, any model. The fix is one command.",
  keywords: [
    "nextflow",
    "bioinformatics pipeline",
    "slurm",
    "aws batch",
    "hpc debugging",
    "oom kill",
    "workflow failure",
    "tardigrade",
  ],
  openGraph: {
    title: "tardigrade — reads your failed Nextflow run and tells you why",
    description:
      "Diagnoses the failed process, cross-references trace.txt, and patches nextflow.config. Any scheduler, any model.",
    url: SITE,
    siteName: "tardigrade-agent",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${googleSans.variable} ${geistMono.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
