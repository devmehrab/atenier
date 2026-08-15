import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-background border-t border-border/40 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-20 mb-16">
          {/* Brand Col */}
          <div className="col-span-1 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <p className="font-semibold text-xl uppercase text-foreground">
                Atenier <span className="font-light text-primary">Tech</span>
              </p>
            </Link>
            <p className="text-muted-foreground text-sm font-light leading-relaxed max-w-xs">
              রিয়েল এস্টেট এজেন্সির জন্য প্রিমিয়াম, স্নিগ্ধ এবং আধুনিক ওয়েব
              সলিউশন। আপনার ডিজিটাল উপস্থিতি হোক আরো আস্থার।
            </p>
          </div>

          {/* Links Col */}
          <div className="col-span-1 md:col-span-2 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Quick Links */}
            <div className="flex flex-col gap-4">
              <h5 className="text-sm font-medium uppercase text-foreground mb-2">
                ন্যাভিগেশন
              </h5>
              {["হোম", "টেমপ্লেট", "ফিচারস", "FAQ"].map((item) => (
                <Link
                  key={item}
                  href="#"
                  className="text-sm font-light text-muted-foreground hover:text-primary transition-colors"
                >
                  {item}
                </Link>
              ))}
            </div>

            {/* Social / Contact */}
            <div className="flex flex-col gap-4">
              <h5 className="text-sm font-medium uppercase text-foreground mb-2">
                যোগাযোগ
              </h5>
              <Link
                href={`https://wa.me/8801644935598?text=হ্যালো, আমি Atenier Technologies সম্পর্কে বিস্তারিত জানতে চাই।`}
                className="text-sm font-light text-muted-foreground hover:text-primary transition-colors flex items-center group"
              >
                WhatsApp
                <ArrowUpRight className="w-3 h-3 ml-1 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </Link>
              <Link
                href="https://www.facebook.com/profile.php?id=61585076325424"
                className="text-sm font-light text-muted-foreground hover:text-primary transition-colors flex items-center group"
              >
                Facebook
                <ArrowUpRight className="w-3 h-3 ml-1 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </Link>
              <Link
                href="mailto:hello.atenier@gmail.com"
                className="text-sm font-light text-muted-foreground hover:text-primary transition-colors flex items-center group"
              >
                hello.atenier@gmail.com
                <ArrowUpRight className="w-3 h-3 ml-1 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border/20">
          <p className="text-xs font-light text-muted-foreground tracking-wide mb-4 md:mb-0">
            &copy; {currentYear} Atenier Technologies. সর্বস্বত্ব সংরক্ষিত।
          </p>

          <div className="flex items-center gap-6"></div>
        </div>
      </div>
    </footer>
  );
}
