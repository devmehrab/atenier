import type { Metadata } from "next";
import { Providers } from "./providers";
import "./globals.css";
import { Hind_Siliguri } from "next/font/google"; // Hind Siliguri ইমপোর্ট করা হলো
import { cn } from "@/lib/utils";

// Hind Siliguri কনফিগারেশন
const hindSiliguri = Hind_Siliguri({
  weight: ["300", "400", "500", "600", "700"], // আপনার প্রোজেক্টে প্রয়োজনীয় ওয়েটগুলো
  subsets: ["bengali", "latin"], // বাংলা সাপোর্ট করার জন্য bengali সাবসেট
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "Atenier Technologies | রিয়েল এস্টেট ওয়েব সলিউশন",
  description:
    "Atenier Technologies প্রোভাইড করছে ছোট এবং মাঝারি রিয়েল এস্টেট এজেন্সির জন্য প্রিমিয়াম ওয়েব সলিউশন। কোনো হিডেন চার্জ নেই, লাইভ হওয়া পর্যন্ত হোস্টিং সেটআপ সম্পূর্ণ ফ্রি। (Premium Real Estate Web Solutions & Templates in Bangladesh)",
  keywords: [
    "Real Estate Website Templates",
    "রিয়েল এস্টেট ওয়েবসাইট",
    "Atenier Technologies",
    "Web Agency Bangladesh",
    "রিয়েল এস্টেট এজেন্সি",
    "Free Hosting Setup",
    "ওয়েবসাইট ডেভেলপমেন্ট",
  ],
  openGraph: {
    title: "Atenier Technologies | রিয়েল এস্টেট ওয়েব সলিউশন",
    description:
      "আপনার রিয়েল এস্টেট ব্যবসার জন্য প্রিমিয়াম এবং রেডিমেড ওয়েবসাইট।",
    locale: "bn_BD",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // 'bn' ল্যাঙ্গুয়েজ ট্যাগ এসইও এর জন্য খুবই গুরুত্বপূর্ণ
    <html lang="bn" className="dark scroll-smooth">
      {/* বডিতে ফন্ট ভ্যারিয়েবল এবং টেইলউইন্ড ক্লাসগুলো অ্যাপ্লাই করা হলো */}
      <body
        className={cn(
          "min-h-screen bg-background text-foreground antialiased font-sans",
          hindSiliguri.variable,
        )}
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
