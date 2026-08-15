import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { LuxuryStagger, LuxuryFadeUp } from "../ui/AnimationWrappers";

const faqs = [
  {
    question: "ওয়েবসাইট তৈরিতে কোনো লুকানো বা হিডেন চার্জ আছে কি?",
    answer:
      "না, আমাদের সার্ভিসে কোনো প্রকার লুকানো বা হিডেন চার্জ নেই। আমরা সম্পূর্ণ স্বচ্ছতায় বিশ্বাস করি। আপনি শুধু টেমপ্লেটের নির্ধারিত মূল্য (৬,০০০ টাকা) পরিশোধ করবেন।",
  },
  {
    question: "হোস্টিং সেটআপের জন্য কি আলাদা কোনো চার্জ লাগবে?",
    answer:
      "হোস্টিং সেটআপ সম্পূর্ণ ফ্রি! আপনার রিয়েল এস্টেট ওয়েবসাইটটি লাইভ হওয়া পর্যন্ত যাবতীয় টেকনিক্যাল কনফিগারেশন এবং সেটআপ আমরা বিনামূল্যে করে দেব। (তবে হোস্টিং প্রোভাইডারকে দেওয়া ডোমেইন/হোস্টিং এর রেগুলার ফি আপনাকে বহন করতে হবে, আমরা শুধু সেটআপ চার্জ ফ্রি দিচ্ছি)।",
  },
  {
    question: "ওয়েবসাইট লাইভ হতে কতদিন সময় লাগে?",
    answer:
      "আমাদের রেডিমেড প্রিমিয়াম টেমপ্লেটগুলো ব্যবহার করলে আপনার কনটেন্ট (লোগো, প্রপার্টির তথ্য) পাওয়ার পর ৩ থেকে ৫ কার্যদিবসের মধ্যে ওয়েবসাইট সম্পূর্ণ লাইভ করে দেওয়া হয়।",
  },
  {
    question: "আমি কি পরে প্রপার্টির কন্টেন্ট নিজে পরিবর্তন করতে পারব?",
    answer:
      "হ্যাঁ, অবশ্যই। আমাদের তৈরি ওয়েবসাইটগুলোতে খুব ইউজার-ফ্রেন্ডলি একটি ড্যাশবোর্ড থাকে, যেখান থেকে আপনি ঝামেলা ছাড়াই প্রপার্টি অ্যাড করা, এডিট করা বা রিমুভ করতে পারবেন।",
  },
  {
    question: "ওয়েবসাইটের এসইও (SEO) কি আপনারা করে দিবেন?",
    answer:
      "আমাদের প্রতিটি টেমপ্লেট টেকনিক্যাল এসইও (SEO) অপ্টিমাইজড করে বানানো। তবে গুগল র‍্যাংকিংয়ের জন্য প্রপার্টির ডেসক্রিপশন এবং কি-ওয়ার্ড সমৃদ্ধ কনটেন্ট আপনাকে প্রদান করতে হবে।",
  },
];

export default function FAQSection() {
  return (
    <section
      className="relative w-full py-24 bg-background border-b border-border"
      id="faq"
    >
      <div className="max-w-4xl mx-auto px-6">
        {/* সেকশন হেডার */}
        <LuxuryStagger className="text-center mb-16">
          <LuxuryFadeUp>
            <h2 className="text-sm font-medium  text-primary uppercase mb-4">
              সাধারণ জিজ্ঞাসা
            </h2>
          </LuxuryFadeUp>
          <LuxuryFadeUp>
            <h3 className="text-3xl md:text-4xl font-bold text-foreground ">
              আপনার সব প্রশ্নের{" "}
              <span className="font-light italic text-primary">উত্তর</span>
            </h3>
          </LuxuryFadeUp>
        </LuxuryStagger>

        {/* অ্যাকর্ডিয়ন (shadcn/ui) */}
        <LuxuryStagger>
          <LuxuryFadeUp>
            <Accordion className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem
                  key={index}
                  value={`item-${index}`}
                  className="border-border/50 px-2 data-[state=open]:bg-primary/5 transition-colors duration-500"
                >
                  <AccordionTrigger className="text-left text-base md:text-lg font-medium text-foreground hover:text-primary transition-colors py-6 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground  text-sm md:text-base font-light pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </LuxuryFadeUp>
        </LuxuryStagger>
      </div>
    </section>
  );
}
