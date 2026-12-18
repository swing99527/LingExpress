import { HelpCircle } from "lucide-react";
import { Card } from "./ui/card";
import { faqItems } from "../data/faqData";

export function FAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="py-16 sm:py-24 bg-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full mb-4 text-sm sm:text-base">
            常见问题解答
          </div>
          <h2 id="faq-heading" className="text-slate-900 mb-4 text-3xl sm:text-4xl lg:text-5xl">
            关于 LingExpress 灵思跨境专线的核心疑问
          </h2>
          <p className="text-lg sm:text-xl text-slate-600 max-w-3xl mx-auto">
            涵盖 SD-WAN 专线合规性、多店铺独立 IP 防关联、硬件部署、SLA 保障与试用退款政策
          </p>
        </div>

        <dl className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {faqItems.map((item, index) => (
            <Card
              key={index}
              className="p-6 sm:p-8 border-2 border-slate-100 hover:border-blue-200 hover:shadow-lg transition-all duration-300"
            >
              <div className="inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs mb-3">
                {item.category}
              </div>
              <dt className="flex items-start gap-3 mb-3">
                <HelpCircle
                  className="h-5 w-5 text-blue-600 flex-shrink-0 mt-1"
                  aria-hidden="true"
                />
                <h3 className="text-slate-900 text-base sm:text-lg leading-snug">
                  {item.question}
                </h3>
              </dt>
              <dd className="text-slate-600 text-sm sm:text-base leading-relaxed pl-8">
                {item.answer}
              </dd>
            </Card>
          ))}
        </dl>
      </div>
    </section>
  );
}
