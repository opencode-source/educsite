import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import "vazirmatn/Vazirmatn-Variable-font-face.css";
import "./globals.css";
import Providers from "@/components/Providers";

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "OpenCode — یادگیری برنامه‌نویسی",
  description:
    "OpenCode یک پلتفرم آموزش برنامه‌نویسی است که دوره‌های رایگان و ویژه در زمینه‌ی جاوااسکریپت، ری‌اکت، پایتون، MERN، هوش مصنوعی و امنیت سایبری ارائه می‌دهد.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background font-sans text-foreground">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
