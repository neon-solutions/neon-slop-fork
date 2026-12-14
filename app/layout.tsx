import type { Metadata } from "next";
import { connection } from "next/server";
import "@fontsource-variable/inter";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { ThemedToaster } from "@/components/themed-toaster";
import { NO_FLASH_SCRIPT } from "@/lib/theme";

const title = "Neon Slop Fork | A console built on the public Neon API";
const description =
  "Create Postgres projects, branch databases, and run SQL in an open-source clone of the Neon console built with the public Neon API.";
const image = {
  url: "/share.png",
  width: 1200,
  height: 630,
  alt: "Neon Slop Fork: The Neon console rebuilt on the public API, with a green and blue branch icon.",
};

export async function generateMetadata(): Promise<Metadata> {
  const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  // Self-hosted builds can receive their public origin only at server startup.
  if (!domain) await connection();

  return {
    metadataBase: domain
      ? new URL(`https://${domain}`)
      : new URL("/", process.env.BETTER_AUTH_URL ?? "http://localhost:3030"),
    title,
    description,
    openGraph: {
      type: "website",
      url: "./",
      title,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: NO_FLASH_SCRIPT }} />
      </head>
      <body>
        <ThemeProvider>
          {children}
          <ThemedToaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
