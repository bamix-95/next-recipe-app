import { DM_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/recipe/Header";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "Recipe App",
  description: "A simple recipe application built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${dmSans.className} antialiased bg-background text-foreground`}
      >
        <Header />

        <main className="mx-auto w-full max-w-7xl min-h-[calc(100vh-4rem)] px-6 md:px-8 lg:px-12 py-16">
          {children}
        </main>
      </body>
    </html>
  );
}
