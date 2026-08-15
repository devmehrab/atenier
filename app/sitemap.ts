import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://atenier.com"; // আপনার আসল ডোমেইন দিয়ে রিপ্লেস করুন

  return [
    {
      url: baseUrl,
      lastModified: new Date(), // প্রতিবার বিল্ড হওয়ার সময় আজকের ডেট নিয়ে নিবে
      changeFrequency: "weekly", // গুগলকে বোঝাবে যে পেজটি সপ্তাহে অন্তত একবার আপডেট হয়
      priority: 1, // যেহেতু এটি মূল ল্যান্ডিং পেজ, তাই প্রায়োরিটি সবচেয়ে বেশি (1.0)
    },
    // ভবিষ্যতে যদি আরও পেজ যোগ করেন, তবে এখানে নিচে নিচে যুক্ত করবেন। যেমন:
    // {
    //   url: `${baseUrl}/templates`,
    //   lastModified: new Date(),
    //   changeFrequency: 'monthly',
    //   priority: 0.8,
    // },
  ];
}
