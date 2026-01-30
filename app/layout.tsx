import type { Metadata, Viewport } from "next";
import { Nunito } from "next/font/google";
import { ClerkProvider } from "@clerk/nextjs";
import { Toaster } from "@/components/ui/sonner";
import { ExitModal } from "@/components/modals/exit-modal";
import { DebugConsoleCapture } from "@/components/debug-console-capture";
import { LocaleHtmlAttributes } from "@/components/locale-html-attributes";
import "./globals.css";
import HeartsModal from "@/components/modals/heart-modal";

const font = Nunito({ subsets: ["latin"] });

export const viewport: Viewport = {
  themeColor: "#22C55E",
};

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_URL || "http://localhost:3000"),
  title: {
    default: "Language Pro by Mobi App Tech",
    template: "%s - Language Pro by Mobi App Tech",
  },
  description:
    "Dive into the world of languages with Language Pro. Master new languages, enhance your skills, and unfold your potential. Start your linguistic journey with Language Pro today!",
  twitter: {
    card: "summary_large_image",
  },
  verification: {
    google: "w3roI87t-dIyKe7ReAdSWUVpWCe7K1pP_EXUidsZ3xI",
    me: "Mobi App Tech",
  },
  keywords: [
    "reactjs",
    "nextjs",
    "vercel",
    "react",
    "Mobi App Tech",
    "Mobi App Tech",
    "Language Pro",
    "Mobi App Tech Miscellaneous Studio",
    "duolingo-clone",
    "learn-language",
    "shadcn",
    "shadcn-ui",
    "radix-ui",
    "cn",
    "clsx",
    "lingo",
    "postgresql",
    "sonner",
    "drizzle",
    "zustand",
    "mysql",
    "lucide-react",
    "next-themes",
    "clerk-themes",
    "clerk",
    "postcss",
    "prettier",
    "react-dom",
    "tailwindcss",
    "tailwindcss-animate",
    "ui/ux",
    "js",
    "javascript",
    "typescript",
    "eslint",
    "html",
    "css",
  ],
  authors: {
    name: "Mobi App Tech",
    url: "https://Mobi App Tech.vercel.app/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      appearance={{
        layout: {
          logoImageUrl: "/favicon.ico",
        },
        variables: {
          colorPrimary: "#22C55E",
        },
      }}
    >
      <html lang="en">
        <body className={font.className}>
          <LocaleHtmlAttributes />
          <DebugConsoleCapture />
          <Toaster theme="light" richColors closeButton />
          <ExitModal />
          <HeartsModal />
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
