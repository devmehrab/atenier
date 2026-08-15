import Link from "next/link";
import { Button } from "@/components/ui/button";
import { LuxuryStagger, LuxuryFadeUp } from "../ui/AnimationWrappers";
import Navbar from "../layout/Navbar";
import { MessageCircle } from "lucide-react";

export default function HeroSection() {
  return (
    <section
      className="relative w-full min-h-screen bg-background text-foreground flex flex-col overflow-hidden border-b border-border"
      id="home"
    >
      <Navbar />

      <div className="flex-grow flex items-center justify-center px-4 py-20 relative z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />

        <LuxuryStagger className="max-w-5xl mx-auto text-center flex flex-col items-center">
          <LuxuryFadeUp>
            <div className="inline-flex items-center border border-primary/30 bg-primary/5 px-5 py-2 text-xs md:text-sm font-medium text-primary mb-8 uppercase rounded-sm">
              এক্সক্লুসিভ রিয়েল এস্টেট ওয়েব সলিউশন
            </div>
          </LuxuryFadeUp>

          <LuxuryFadeUp>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-8  md:">
              আপনার এজেন্সিকে দিন একটি <br className="hidden md:block" />
              <span className="text-primary font-light italic">
                প্রিমিয়াম ডিজিটাল সিগনেচার
              </span>
            </h1>
          </LuxuryFadeUp>

          <LuxuryFadeUp>
            <p className="text-base md:text-xl text-muted-foreground mb-12  max-w-3xl font-light">
              Atenier Technologies-এর সাথে শুরু করুন আপনার আভিজাত্যের অনলাইন
              যাত্রা। ছোট ও মাঝারি রিয়েল এস্টেট এজেন্সির জন্য তৈরি আমাদের
              এক্সক্লুসিভ টেমপ্লেটগুলোতে কোনো হিডেন চার্জ নেই। হোস্টিং থেকে শুরু
              করে ওয়েবসাইট লাইভ হওয়া পর্যন্ত{" "}
              <strong>সম্পূর্ণ সেটআপ বিনামূল্যে</strong>। আপনার ক্লায়েন্টদের
              দিন একটি বিশ্বস্ত ও প্রফেশনাল অভিজ্ঞতা।
            </p>
          </LuxuryFadeUp>

          <LuxuryFadeUp className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full sm:w-auto">
            <Link
              href="https://wa.me/8801644935598?text=হ্যালো,%20আমি%20Atenier%20Technologies%20এর%20ওয়েব%20সলিউশন%20সম্পর্কে%20জানতে%20চাই।"
              target="_blank"
              className="w-full sm:w-auto"
            >
              <Button
                size="lg"
                className="w-full sm:w-auto rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 text-sm md:text-base px-10 h-14 uppercase font-semibold transition-all duration-300 shadow-sm shadow-primary/20 group"
              >
                <MessageCircle className="w-5 h-5 opacity-90 transition-transform duration-300 group-hover:scale-110" />
                Whatsapp করুন
              </Button>
            </Link>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto rounded-none border-border bg-transparent text-foreground hover:border-primary hover:text-primary text-sm md:text-base px-10 h-14 uppercase"
            >
              <Link href="#templates">টেমপ্লেট গ্যালারি</Link>
            </Button>
          </LuxuryFadeUp>

          <LuxuryFadeUp className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-0 w-full max-w-3xl border-t border-b border-border/50 py-6">
            <div className="flex flex-col items-center justify-center sm:border-r border-border/50 px-4">
              <span className="text-2xl font-bold text-primary mb-1">০৳</span>
              <span className="text-xs text-muted-foreground uppercase">
                হিডেন চার্জ
              </span>
            </div>
            <div className="flex flex-col items-center justify-center sm:border-r border-border/50 px-4">
              <span className="text-2xl font-bold text-primary mb-1">১০০%</span>
              <span className="text-xs text-muted-foreground uppercase">
                ফ্রি সেটআপ ও হোস্টিং
              </span>
            </div>
            <div className="flex flex-col items-center justify-center px-4">
              <span className="text-2xl font-bold text-primary mb-1">
                ৩ দিন
              </span>
              <span className="text-xs text-muted-foreground uppercase">
                ডেলিভারি সময়
              </span>
            </div>
          </LuxuryFadeUp>
        </LuxuryStagger>
      </div>
    </section>
  );
}
