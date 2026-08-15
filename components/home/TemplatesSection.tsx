import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ExternalLink, MessageCircle } from "lucide-react";
import { LuxuryStagger, LuxuryFadeUp } from "../ui/AnimationWrappers";

// ডেমো টেমপ্লেট ডেটা (ছবিগুলো public/images/templates/ ফোল্ডারে রাখবেন)
const templates = [
  {
    id: 1,
    title: "The Horizon হরাইজন",
    description:
      "লাক্সারি অ্যাপার্টমেন্ট এবং প্রিমিয়াম ভিলা প্রজেক্টের জন্য নিখুঁত একটি মিনিমাল ডিজাইন।",
    price: "৬,০০০",
    image: "/images/templates/template-1.avif", // ইমেজের পাথ
    demoLink: "#",
    whatsappMessage:
      "হ্যালো, আমি 'The Horizon' টেমপ্লেটটি সম্পর্কে বিস্তারিত জানতে চাই।",
  },
  {
    id: 2,
    title: "Urban Estate (আরবান এস্টেট)",
    description:
      "শহরের কমার্শিয়াল স্পেস এবং রেসিডেনশিয়াল প্রপার্টি বিক্রির জন্য প্রফেশনাল লেআউট।",
    price: "৬,০০০",
    image: "/images/templates/template-2.avif",
    demoLink: "#",
    whatsappMessage:
      "হ্যালো, আমি 'Urban Estate' টেমপ্লেটটি সম্পর্কে বিস্তারিত জানতে চাই।",
  },
  {
    id: 3,
    title: "Villa Vista (ভিলা ভিস্তা)",
    description:
      "রিসোর্ট, হলিডে হোম এবং এক্সক্লুসিভ প্রপার্টি শোকেস করার জন্য একটি নান্দনিক ডিজাইন।",
    price: "৬,০০০",
    image: "/images/templates/template-3.avif",
    demoLink: "#",
    whatsappMessage:
      "হ্যালো, আমি 'Villa Vista' টেমপ্লেটটি সম্পর্কে বিস্তারিত জানতে চাই।",
  },
];

// আপনার হোয়াটসঅ্যাপ নাম্বার দিন (কান্ট্রি কোড সহ, যেমন: 8801700000000)
const WHATSAPP_NUMBER = "8801644935598";

export default function TemplatesSection() {
  return (
    <section
      className="relative w-full py-24 bg-background border-b border-border"
      id="templates"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* সেকশন হেডার */}
        <LuxuryStagger className="text-center max-w-2xl mx-auto mb-16">
          <LuxuryFadeUp>
            <h2 className="text-sm font-medium  text-primary uppercase mb-4">
              রেডিমেড কালেকশন
            </h2>
          </LuxuryFadeUp>
          <LuxuryFadeUp>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground ">
              আপনার পছন্দের{" "}
              <span className="font-light italic text-primary">টেমপ্লেটটি</span>{" "}
              বেছে নিন
            </h3>
          </LuxuryFadeUp>
          <LuxuryFadeUp>
            <p className="text-muted-foreground mt-4 font-light">
              আমাদের প্রতিটি টেমপ্লেট রিয়েল এস্টেট ব্যবসার জন্য বিশেষভাবে
              অপ্টিমাইজ করা। পছন্দ করুন, এবং বাকি সেটআপের দায়িত্ব আমাদের।
            </p>
          </LuxuryFadeUp>
        </LuxuryStagger>

        {/* টেমপ্লেট কার্ড গ্রিড */}
        <LuxuryStagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((template) => (
            <LuxuryFadeUp key={template.id} className="flex h-full">
              <div className="group flex flex-col w-full bg-card/30 backdrop-blur-md border border-border/40 hover:border-primary/40 hover:shadow-2xl hover:shadow-primary/5 hover:-translate-y-1.5 transition-all duration-500 rounded-2xl overflow-hidden relative">
                {/* ইমেজ কন্টেইনার */}
                <div className="relative w-full aspect-[4/3] bg-muted/20 overflow-hidden">
                  {/* ফ্লোটিং প্রিমিয়াম ব্যাজ */}
                  <div className="absolute top-4 left-4 z-20 bg-background/80 backdrop-blur-md border border-border/50 text-xs font-medium px-4 py-1.5 rounded-full text-foreground shadow-sm">
                    প্রিমিয়াম ডিজাইন
                  </div>

                  {/* বটম গ্রেডিয়েন্ট (ইমেজ ও টেক্সটের মাঝে স্মুথ ব্লেন্ডিং এর জন্য) */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 opacity-90" />
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay" />

                  <img
                    src={template.image}
                    alt={template.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-[1.5s] ease-out"
                  />
                </div>

                {/* টেক্সট ও কন্টেন্ট */}
                <div className="p-7 flex flex-col flex-grow relative z-20 -mt-8">
                  <div className="flex justify-between items-start mb-4 mt-4">
                    <h4 className="text-xl md:text-2xl font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                      {template.title}
                    </h4>

                    {/* প্রাইস ট্যাগ হাইলাইট */}
                    <span className="text-base font-bold text-primary bg-primary/10 px-3 py-1 rounded-lg border border-primary/20">
                      ৳{template.price}
                    </span>
                  </div>

                  <p className="text-muted-foreground text-sm font-light leading-relaxed mb-8 flex-grow">
                    {template.description}
                  </p>

                  <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3 mt-auto pt-6 border-t border-border/40">
                    {/* Link ট্যাগ দিয়ে Button কে র‍্যাপ করা হয়েছে (asChild বাদ দেওয়া হয়েছে) */}
                    <Link
                      href={template.demoLink}
                      target="_blank"
                      className="w-full"
                    >
                      <Button
                        variant="outline"
                        className="w-full rounded-xl border-border/60 hover:border-primary/60 hover:bg-primary/5 hover:text-primary transition-all duration-300 h-12 text-sm font-medium group/btn"
                      >
                        <ExternalLink className="w-[18px] h-[18px] mr-2 opacity-70 transition-all duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5 group-hover/btn:opacity-100" />
                        লাইভ ডেমো দেখুন
                      </Button>
                    </Link>

                    <Link
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(template.whatsappMessage)}`}
                      target="_blank"
                      className="w-full"
                    >
                      <Button className="w-full rounded-xl bg-primary text-primary-foreground hover:bg-primary/90 transition-all duration-300 h-12 text-sm font-medium shadow-sm shadow-primary/20 group/btn">
                        <MessageCircle className="w-[18px] h-[18px] mr-2 opacity-90 transition-transform duration-300 group-hover/btn:scale-110" />
                        আগ্রহী? কথা বলুন
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </LuxuryFadeUp>
          ))}
        </LuxuryStagger>
      </div>
    </section>
  );
}
