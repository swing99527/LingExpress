import type { MouseEvent } from "react";
import { ArrowRight, Activity, Wifi, Globe2, ShieldCheck } from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { HERO_METRICS } from "../data/serviceData";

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
      className="relative min-h-[88vh] flex items-center overflow-hidden bg-[#06112B] pt-20 sm:pt-24"
      aria-labelledby="hero-heading"
    >
      {/* Background Image - eager + high priority for optimal LCP */}
      <div className="absolute inset-0 z-0">
        <ImageWithFallback
          src="/images/hero-bg.webp"
          alt="LingExpress 灵思跨境专线覆盖 21 个国家和地区原生家庭住宅 IP 网络拓扑图"
          className="w-full h-full object-cover object-center opacity-55"
          width={1600}
          height={900}
          loading="eager"
          decoding="async"
          {...({ fetchpriority: "high" } as Record<string, string>)}
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#06112B]/90 via-[#0A1D42]/80 to-[#06112B]/96"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(20,184,166,0.16),transparent_55%)]"
          aria-hidden="true"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24 w-full">
        <div className="max-w-4xl">
          {/* Eyebrow Tag */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-400/12 border border-teal-400/30 text-teal-200 text-xs sm:text-sm font-medium tracking-wide mb-6">
            <span className="w-2 h-2 rounded-full bg-teal-400" aria-hidden="true" />
            LingExpress 灵思跨境专线 · 服务手册与套餐报价
          </div>

          {/* Primary Headline */}
          <h1
            id="hero-heading"
            className="text-white font-bold tracking-tight leading-[1.14] text-4xl sm:text-5xl lg:text-6xl mb-6"
          >
            跨境网络专线
            <span className="block mt-2 sm:mt-3 text-2xl sm:text-3xl lg:text-4xl font-semibold text-teal-300">
              面向跨境电商、TikTok 店铺与海外 AI 应用
            </span>
          </h1>

          {/* Subtitle / Summary */}
          <p
            id="hero-summary"
            className="text-base sm:text-xl text-slate-200 max-w-3xl leading-relaxed mb-8"
          >
            配备<strong className="text-white font-semibold">原生家庭住宅 IP</strong>，
            <strong className="text-white font-semibold">国内外流量自动分流</strong>。
            一台专线设备可同时连接多台电脑和手机，支持 Wi-Fi 和网线接入，团队高效协同无忧出海。
          </p>

          {/* Feature Pills */}
          <div className="flex flex-wrap gap-3 mb-9 text-xs sm:text-sm text-slate-200">
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/8 border border-white/15 backdrop-blur-sm">
              <ShieldCheck className="w-4 h-4 text-teal-300 flex-shrink-0" aria-hidden="true" />
              原生家庭住宅 IP（21 地可选）
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/8 border border-white/15 backdrop-blur-sm">
              <Globe2 className="w-4 h-4 text-sky-300 flex-shrink-0" aria-hidden="true" />
              国内外流量智能自动分流
            </span>
            <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/8 border border-white/15 backdrop-blur-sm">
              <Wifi className="w-4 h-4 text-teal-300 flex-shrink-0" aria-hidden="true" />
              Wi-Fi + 网线 · 最多 30 台设备同连
            </span>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3.5 sm:items-center">
            <Button
              size="lg"
              asChild
              className="bg-teal-500 hover:bg-teal-400 text-[#06112B] font-bold px-7 h-13 text-base sm:text-lg rounded-xl shadow-lg shadow-teal-950/40 transition-colors"
            >
              <a href="#pricing" onClick={(e) => handleAnchorClick(e, "pricing")}>
                查看三档套餐报价
                <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
              </a>
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="bg-white/5 hover:bg-white/12 text-white border-white/25 hover:border-white/40 font-semibold px-6 h-13 text-base rounded-xl transition-colors"
            >
              <a href="/network-check">
                <Activity className="mr-2 h-4 w-4 text-teal-300" aria-hidden="true" />
                免费 10 秒网络测速体检
              </a>
            </Button>
          </div>
        </div>

        {/* Architectural 3-Column KPI Strip (Mirrors PDF Cover Bottom) */}
        <div className="mt-14 sm:mt-16 pt-8 sm:pt-10 border-t border-white/15">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-0 sm:divide-x sm:divide-white/15 max-w-4xl">
            {HERO_METRICS.map((metric, idx) => (
              <div key={metric.label} className={idx === 0 ? "sm:pr-8" : "sm:px-8"}>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl sm:text-5xl font-bold text-teal-300 tabular-nums tracking-tight">
                    {metric.value}
                  </span>
                  <span className="text-base sm:text-lg font-medium text-white">
                    {metric.label}
                  </span>
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-slate-300">{metric.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
