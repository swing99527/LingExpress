import type { MouseEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function Hero() {
  const handleAnchorClick = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    const element = document.getElementById(id);
    if (element) {
      event.preventDefault();
      element.scrollIntoView({ behavior: "smooth" });
      if (typeof window !== "undefined") {
        window.history.replaceState(null, "", `#${id}`);
      }
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-labelledby="hero-heading"
    >
      {/* Background Image - eager + high priority for optimal LCP */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="/images/hero-bg.webp"
          alt="LingExpress 灵思跨境专线全球 30+ 节点网络拓扑背景图"
          className="w-full h-full object-cover"
          width={1600}
          height={900}
          loading="eager"
          decoding="async"
          {...({ fetchpriority: "high" } as Record<string, string>)}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-blue-900/90 to-slate-900/95"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-32 text-center">
        <div className="space-y-8 sm:space-y-12">
          {/* Main Message - Clear Brand + Core Keywords + High Conversion */}
          <div className="space-y-4 sm:space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 text-blue-200 text-xs sm:text-sm">
              LingExpress 灵思跨境专线 · 合规备案 SD-WAN 企业级跨境网络
            </div>

            <h1 id="hero-heading" className="text-white leading-tight text-4xl sm:text-5xl lg:text-6xl">
              企业级合规跨境专线
              <br />
              <span className="text-red-400">终结跨境电商流失订单和客户</span>
            </h1>

            <p
              id="hero-summary"
              className="text-lg sm:text-2xl text-slate-200 max-w-3xl mx-auto leading-relaxed"
            >
              30-50ms 低时延 SD-WAN 跨境网络 + 每店铺独立固定 IP 防关联 + AI 智能运营，
              <br className="hidden sm:inline" />
              <span className="text-blue-300">一站式解决 TikTok 直播卡顿、支付超时与账号封禁难题</span>
            </p>
          </div>

          {/* Single Clear CTA */}
          <div className="pt-4">
            <Button
              size="lg"
              asChild
              className="bg-orange-500 hover:bg-orange-600 text-white px-8 sm:px-12 py-6 sm:py-8 text-xl sm:text-2xl shadow-2xl hover:shadow-orange-500/50 transition-all w-full sm:w-auto"
            >
              <a href="#contact" onClick={(e) => handleAnchorClick(e, "contact")}>
                免费诊断我的问题
                <ArrowRight className="ml-2 sm:ml-3 h-6 sm:h-7 w-6 sm:w-7" aria-hidden="true" />
              </a>
            </Button>
            <p className="mt-4 sm:mt-6 text-slate-300 text-base sm:text-lg">
              7天免费试用 · 不满意全额退款 · 99.9% SLA 保障
            </p>
          </div>

          {/* Minimal Trust Indicator */}
          <div className="pt-8 sm:pt-12">
            <p className="text-slate-400 mb-4 text-sm sm:text-base">
              已帮助 500+ 跨境电商与直播出海企业解决网络、防关联与运营效率问题
            </p>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-4 sm:bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <a
          href="#problems"
          onClick={(e) => handleAnchorClick(e, "problems")}
          className="flex flex-col items-center gap-2 text-white/60 hover:text-white/90 transition-colors animate-bounce"
        >
          <span className="text-xs sm:text-sm">了解具体问题</span>
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
