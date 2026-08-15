import { Gem, ShieldCheck, Server, Rocket } from "lucide-react";
import { LuxuryStagger, LuxuryFadeUp } from "../ui/AnimationWrappers";

const features = [
  {
    icon: <Gem className="w-6 h-6 stroke-[1.5]" />,
    title: "প্রিমিয়াম ডিজাইন",
    description:
      "রিয়েল এস্টেট ক্লায়েন্টদের আকর্ষণ করতে অ্যাপল-স্ট্যান্ডার্ড মিনিমাল এবং রেসপনসিভ ইউজার ইন্টারফেস (UI)।",
  },
  {
    icon: <ShieldCheck className="w-6 h-6 stroke-[1.5]" />,
    title: "কোনো হিডেন চার্জ নেই",
    description:
      "স্বচ্ছতা আমাদের মূলনীতি। প্যাকেজের বাইরে কোনো অতিরিক্ত বা লুকানো খরচ আপনাকে বহন করতে হবে না।",
  },
  {
    icon: <Server className="w-6 h-6 stroke-[1.5]" />,
    title: "ফ্রি সেটআপ ও হোস্টিং",
    description:
      "আপনার ওয়েবসাইটটি সম্পূর্ণ লাইভ হওয়া পর্যন্ত সার্ভার ও হোস্টিং সেটআপের সব দায়িত্ব আমাদের, একদম ফ্রি।",
  },
  {
    icon: <Rocket className="w-6 h-6 stroke-[1.5]" />,
    title: "এসইও (SEO) রেডি",
    description:
      "গুগল সার্চে আপনার এজেন্সিকে সামনে আনতে টেকনিক্যাল এসইও ফ্রেন্ডলি আর্কিটেকচার দিয়ে তৈরি।",
  },
];

export default function ValueProps() {
  return (
    <section
      className="relative w-full py-24 bg-background border-b border-border"
      id="features"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* সেকশন হেডার */}
        <LuxuryStagger className="text-center max-w-2xl mx-auto mb-16">
          <LuxuryFadeUp>
            <h2 className="text-sm font-medium  text-primary uppercase mb-4">
              কেন আমরা সেরা?
            </h2>
          </LuxuryFadeUp>
          <LuxuryFadeUp>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground ">
              আপনার এজেন্সির জন্য{" "}
              <span className="font-bold italic text-primary">নির্ভরযোগ্য</span>{" "}
              ডিজিটাল পার্টনার
            </h3>
          </LuxuryFadeUp>
        </LuxuryStagger>

        {/* ভ্যালু প্রপস গ্রিড (ফ্ল্যাট এবং বর্ডার-বেসড) */}
        <LuxuryStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <LuxuryFadeUp key={index} className="h-full">
              <div className="group h-full flex flex-col p-8 border border-border/50 bg-background hover:bg-primary/5 transition-colors duration-500 rounded-sm">
                {/* আইকন কন্টেইনার */}
                <div className="w-12 h-12 flex items-center justify-center bg-primary/10 text-primary mb-6 rounded-sm group-hover:scale-110 transition-transform duration-500">
                  {feature.icon}
                </div>

                {/* টেক্সট */}
                <h4 className="text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h4>
                <p className="text-muted-foreground  text-sm font-light">
                  {feature.description}
                </p>
              </div>
            </LuxuryFadeUp>
          ))}
        </LuxuryStagger>
      </div>
    </section>
  );
}
