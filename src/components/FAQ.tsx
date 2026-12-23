import { HelpCircle } from "lucide-react";
import { Card } from "./ui/card";
import { faqItems } from "../data/faqData";

export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-20 sm:py-24 bg-[#F4F8FB] border-t border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-700 mb-2">
              常见问题解答
            </p>
            <h2
              id="faq-heading"
              className="text-3xl sm:text-4xl font-bold text-[#0A1D42] tracking-tight"
            >
              关于跨境网络专线的核心疑问
            </h2>
          </div>
          <p className="text-slate-600 text-base sm:text-lg max-w-xl">
            涵盖 21 地原生住宅 IP、国内外自动分流、三档套餐选型、ChatGPT/Gemini 支持与 24 小时售后。
          </p>
        </div>

        <dl className="grid md:grid-cols-2 gap-6">
          {faqItems.map((item) => (
            <Card
              key={item.question}
              className="p-6 sm:p-7 border border-slate-200 hover:border-teal-500/60 hover:shadow-md transition-all duration-200 rounded-xl bg-white"
            >
              <div className="inline-block px-2.5 py-1 bg-teal-50 text-teal-800 border border-teal-200/70 rounded-md text-xs font-semibold mb-3">
                {item.category}
              </div>
              <dt className="flex items-start gap-2.5 mb-3">
                <HelpCircle
                  className="h-5 w-5 text-teal-700 flex-shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <h3 className="text-[#0A1D42] font-bold text-base sm:text-[17px] leading-snug">
                  {item.question}
                </h3>
              </dt>
              <dd className="text-slate-600 text-sm sm:text-[15px] leading-relaxed pl-7">
                {item.answer}
              </dd>
            </Card>
          ))}
        </dl>
      </div>
    </section>
  );
}
