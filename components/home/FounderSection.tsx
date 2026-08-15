import { Quote } from "lucide-react";
import { LuxuryStagger, LuxuryFadeUp } from "../ui/AnimationWrappers";

export default function FounderSection() {
  return (
    <section className="relative w-full py-20 bg-background border-b border-border/40 flex justify-center px-6">
      <LuxuryStagger className="max-w-4xl w-full">
        <LuxuryFadeUp>
          <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 p-8 md:p-12 bg-card/20 backdrop-blur-sm border border-border/40 rounded-3xl relative overflow-hidden group">
            {/* ব্যাকগ্রাউন্ডের স্নিগ্ধ গ্লো (Hover effect) */}
            <div className="absolute top-0 right-0 -mt-16 -mr-16 w-48 h-48 bg-primary/10 rounded-full blur-[80px] transition-all duration-700 group-hover:bg-primary/20" />

            {/* ফাউন্ডার ইমেজ (Avatar) */}
            <div className="flex-shrink-0 relative z-10">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border border-primary/30 p-1 transition-transform duration-500 group-hover:scale-105">
                <div className="w-full h-full rounded-full overflow-hidden bg-muted/20">
                  {/* আপনার নিজের ছবি public/images/ ফোল্ডারে রেখে এখানে পাথ দিন */}
                  <img
                    src="/images/mehrab-hossain.png"
                    alt="Mehrab Hossain - Founder & CEO"
                    className="w-full h-full object-cover group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                  />
                </div>
              </div>
            </div>

            {/* টেক্সট ও কন্টেন্ট */}
            <div className="flex-col text-center md:text-left relative z-10">
              <Quote className="w-8 h-8 text-primary/40 mb-4 mx-auto md:mx-0" />

              <p className="text-muted-foreground text-base md:text-lg font-light leading-relaxed mb-6 italic">
                "একটি প্রফেশনাল ওয়েবসাইট শুধু আপনার প্রপার্টিই দেখায় না,
                ক্লায়েন্টের মনে বিশ্বাসও তৈরি করে। দীর্ঘদিনের ওয়েব ডেভেলপমেন্ট
                অভিজ্ঞতা দিয়ে আমি এবং আমার টিম রিয়েল এস্টেট ব্যবসার ডিজিটাল
                গ্রোথ নিশ্চিত করতে কাজ করে যাচ্ছি।"
              </p>

              <div>
                <h4 className="text-foreground text-lg md:text-xl font-medium">
                  মেহরাব হোসেন
                </h4>
                <p className="text-primary text-xs md:text-sm uppercase mt-1">
                  ফাউন্ডার এবং সিইও, Atenier Tech.
                </p>
              </div>
            </div>
          </div>
        </LuxuryFadeUp>
      </LuxuryStagger>
    </section>
  );
}
