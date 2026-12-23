import { useState, type MouseEvent } from "react";
import { Check, ArrowRight, SlidersHorizontal, Wifi, Globe2 } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { PRICING_TIERS, BANDWIDTH_GUIDE } from "../data/serviceData";

export function Pricing() {
  const [selectedTierId, setSelectedTierId] = useState<string>("advanced");

  const handleSelectPlan = (event: MouseEvent<HTMLAnchorElement>, planLabel: string) => {
    const element = document.getElementById("contact");
    if (element) {
      event.preventDefault();
      element.scrollIntoView({ behavior: "smooth" });
      if (typeof window !== "undefined") {
        const params = new URLSearchParams();
        params.set("plan", planLabel);
        window.history.replaceState(null, "", `#contact?${params.toString()}`);
        window.dispatchEvent(new CustomEvent("lingexpress:select-plan", { detail: { plan: planLabel } }));
      }
    }
  };

  return (
    <section id="pricing" aria-labelledby="pricing-heading" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-700 mb-2">
              套餐与报价 · 04
            </p>
            <h2
              id="pricing-heading"
              className="text-3xl sm:text-4xl font-bold text-[#0A1D42] tracking-tight"
            >
              专线套餐报价
            </h2>
          </div>
          <p className="text-slate-600 text-base sm:text-lg max-w-xl">
            一台专线设备可同时连接多台电脑和手机。21 个国家和地区可选，支持 Wi-Fi 和网线接入，国内外流量自动分流。
          </p>
        </div>

        {/* Interactive Quick Tier Matcher */}
        <div className="mb-10 p-5 sm:p-6 rounded-2xl bg-[#F4F8FB] border border-slate-200">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-[#0A1D42] text-teal-300 flex items-center justify-center flex-shrink-0">
                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#0A1D42]">按您的使用场景快速匹配套餐</h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  先统计同时联网的电脑、手机和平板总数，再结合住宅 IP 需求和上传量选择
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="选择业务场景匹配套餐">
              {[
                { id: "basic", label: "5-8 台 · 日常运营（20M）" },
                { id: "advanced", label: "8-15 台 · 团队协作（50M）" },
                { id: "pro", label: "15-30 台 · 批量上传（100M）" },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setSelectedTierId(opt.id)}
                  aria-pressed={selectedTierId === opt.id}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors min-h-[40px] ${
                    selectedTierId === opt.id
                      ? "bg-teal-600 text-white shadow-sm"
                      : "bg-white text-slate-700 border border-slate-200 hover:border-teal-500"
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-7 mb-12">
          {PRICING_TIERS.map((plan) => {
            const isHighlighted = selectedTierId === plan.id;
            return (
              <Card
                key={plan.id}
                className={`relative flex flex-col rounded-2xl overflow-hidden transition-all duration-200 ${
                  isHighlighted
                    ? "border-2 border-[#0A1D42] shadow-xl bg-white"
                    : "border border-slate-200 shadow-sm hover:border-slate-300 hover:shadow-md bg-white"
                }`}
              >
                {/* Top Accent Bar */}
                <div
                  className={`h-1.5 w-full ${
                    isHighlighted ? "bg-gradient-to-r from-[#0A1D42] to-teal-500" : "bg-slate-200"
                  }`}
                  aria-hidden="true"
                />

                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  {/* Header & Badge */}
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-2xl font-bold text-[#0A1D42]">{plan.name}</h3>
                      <p className="text-xs sm:text-sm font-medium text-teal-700 mt-0.5">
                        {plan.scenarioTitle}
                      </p>
                    </div>
                    {plan.badge && (
                      <span
                        className={`px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap ${
                          plan.recommended
                            ? "bg-[#0A1D42] text-teal-300"
                            : "bg-teal-50 text-teal-800 border border-teal-200"
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  {/* Price */}
                  <div className="pb-5 mb-5 border-b border-slate-200">
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-semibold text-sky-700">¥</span>
                      <span className="text-4xl sm:text-5xl font-bold text-sky-700 tabular-nums tracking-tight">
                        {plan.price}
                      </span>
                      <span className="text-sm text-slate-500 ml-1">元/月</span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 mt-2">{plan.scenarioDesc}</p>
                  </div>

                  {/* 3 Key Specs Grid (Mirrors PDF Table Columns) */}
                  <div className="grid grid-cols-3 gap-2 mb-6 p-3 rounded-xl bg-[#F4F8FB] border border-slate-200/70 text-center">
                    <div>
                      <p className="text-[11px] text-slate-500 mb-0.5">专线带宽</p>
                      <p className="text-base font-bold text-[#0A1D42] tabular-nums">
                        {plan.bandwidth}
                      </p>
                    </div>
                    <div className="border-x border-slate-200">
                      <p className="text-[11px] text-slate-500 mb-0.5">原生住宅 IP</p>
                      <p className="text-base font-bold text-[#0A1D42] tabular-nums">
                        {plan.residentialIps}
                      </p>
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-500 mb-0.5">同时连接</p>
                      <p className="text-base font-bold text-teal-700 tabular-nums">
                        {plan.devices}
                      </p>
                    </div>
                  </div>

                  {/* Features */}
                  <ul className="space-y-3 mb-7 flex-1">
                    {plan.highlights.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check
                          className="w-4 h-4 text-teal-600 flex-shrink-0 mt-1"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Button
                    asChild
                    className={`w-full h-12 rounded-xl font-semibold text-sm sm:text-base transition-colors ${
                      isHighlighted
                        ? "bg-[#0A1D42] hover:bg-[#132E63] text-white"
                        : "bg-slate-900 hover:bg-[#0A1D42] text-white"
                    }`}
                  >
                    <a
                      href="#contact"
                      onClick={(e) =>
                        handleSelectPlan(e, `${plan.name}（${plan.bandwidth} / ¥${plan.price}/月）`)
                      }
                    >
                      {plan.cta}
                      <ArrowRight className="ml-2 w-4 h-4" aria-hidden="true" />
                    </a>
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Clean Specification Matrix Table (Mirrors PDF Page 4 Table) */}
        <div className="mb-12 rounded-2xl border border-slate-200 overflow-hidden bg-white">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <caption className="sr-only">
                LingExpress 跨境网络专线基础版、进阶版、专业版三档套餐参数与人民币月费对照表
              </caption>
              <thead>
                <tr className="bg-[#0A1D42] text-white text-sm">
                  <th className="py-3.5 px-5 font-semibold">套餐</th>
                  <th className="py-3.5 px-5 font-semibold">专线带宽</th>
                  <th className="py-3.5 px-5 font-semibold">原生家庭住宅 IP</th>
                  <th className="py-3.5 px-5 font-semibold">同时连接设备数</th>
                  <th className="py-3.5 px-5 font-semibold text-right">月费（元）</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm sm:text-base">
                {PRICING_TIERS.map((plan, idx) => (
                  <tr
                    key={plan.id}
                    className={idx % 2 === 1 ? "bg-[#F4F8FB]" : "bg-white"}
                  >
                    <td className="py-4 px-5 font-bold text-[#0A1D42]">
                      {plan.name}
                      {plan.recommended && (
                        <span className="ml-2 inline-block px-2 py-0.5 text-xs font-semibold rounded bg-teal-100 text-teal-800">
                          推荐
                        </span>
                      )}
                    </td>
                    <td className="py-4 px-5 font-bold text-slate-900 tabular-nums">
                      {plan.bandwidth}
                    </td>
                    <td className="py-4 px-5 font-semibold text-slate-800 tabular-nums">
                      {plan.residentialIps}
                    </td>
                    <td className="py-4 px-5 font-semibold text-teal-700 tabular-nums">
                      {plan.devices}
                    </td>
                    <td className="py-4 px-5 text-right font-bold text-sky-700 text-lg tabular-nums">
                      ¥{plan.price}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="px-5 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-slate-600">
            <span>
              以上为人民币月费。三档套餐均支持跨境电商、TikTok 店铺、ChatGPT 和 Gemini 等应用。
            </span>
            <span className="inline-flex items-center gap-3 font-medium text-slate-700">
              <span className="inline-flex items-center gap-1">
                <Globe2 className="w-3.5 h-3.5 text-teal-600" aria-hidden="true" />
                21 地可选
              </span>
              <span className="inline-flex items-center gap-1">
                <Wifi className="w-3.5 h-3.5 text-sky-600" aria-hidden="true" />
                Wi-Fi + 网线接入
              </span>
            </span>
          </div>
        </div>

        {/* How to Choose Bandwidth Guide (Mirrors PDF Page 4) */}
        <div className="rounded-2xl border border-slate-200 bg-[#F4F8FB] p-6 sm:p-8">
          <h3 className="text-xl font-bold text-[#0A1D42] mb-2">如何选择套餐？</h3>
          <p className="text-sm text-slate-600 mb-6">
            先统计同时联网的电脑、手机和平板总数，再结合住宅 IP 需求和上传量选择对应带宽：
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            {BANDWIDTH_GUIDE.map((item) => (
              <div
                key={item.bandwidth}
                className="bg-white rounded-xl p-5 border border-slate-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-2">
                    <span className="text-2xl font-bold text-teal-700 tabular-nums">
                      {item.bandwidth}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">{item.tier}</span>
                  </div>
                  <h4 className="text-base font-bold text-[#0A1D42] mb-1.5">{item.label}</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
                </div>
                <p className="mt-4 pt-3 border-t border-slate-100 text-xs font-medium text-slate-500">
                  {item.devices}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
