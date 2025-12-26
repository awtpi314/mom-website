import "@radix-ui/themes/styles.css";
import type { Metadata } from "next";
import "./globals.css";
import { Theme } from "@radix-ui/themes";
import { ThemeProvider } from "next-themes";
import AppBar from "@/components/appbar";

export const metadata: Metadata = {
  title: "El Roi Quilts",
  description: "Handcrafting quilts for the glory of God",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning={true}>
      <body className="w-full h-full overflow-hidden">
        <ThemeProvider attribute="class">
          <Theme className="w-full h-full flex flex-col" accentColor="grass">
            <div className="h-18">
              <AppBar />
            </div>
            <div className="flex-1 flex flex-col">{children}</div>
          </Theme>
        </ThemeProvider>
      </body>
    </html>
  );
}
