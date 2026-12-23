import { useState } from "react";
import { Globe2, MapPin, ArrowRight } from "lucide-react";
import { REGION_GROUPS } from "../data/serviceData";

export function CoverageRegions() {
  const [selectedRegion, setSelectedRegion] = useState<string>("all");

  const visibleGroups =
    selectedRegion === "all"
      ? REGION_GROUPS
      : REGION_GROUPS.filter((g) => g.id === selectedRegion);

  return (
    <section
      id="coverage"
      aria-labelledby="coverage-heading"
      className="py-20 sm:py-24 bg-[#F4F8FB] border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200 mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-700 mb-2">
              覆盖范围 · 02
            </p>
            <h2
              id="coverage-heading"
              className="text-3xl sm:text-4xl font-bold text-[#0A1D42] tracking-tight"
            >
              覆盖 <span className="text-teal-700 tabular-nums">21</span> 个国家和地区
            </h2>
          </div>
          <p className="text-slate-600 text-base sm:text-lg max-w-xl">
            根据店铺面向的市场，灵活选择对应所在地的原生家庭住宅 IP。
          </p>
        </div>

        {/* Region Filter Tabs */}
        <div
          className="flex flex-wrap gap-2 mb-8"
          role="tablist"
          aria-label="按大洲筛选覆盖国家和地区"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedRegion === "all"}
            onClick={() => setSelectedRegion("all")}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors min-h-[40px] ${
              selectedRegion === "all"
                ? "bg-[#0A1D42] text-white shadow-sm"
                : "bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:text-[#0A1D42]"
            }`}
          >
            全部地区（21）
          </button>
          {REGION_GROUPS.map((group) => (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={selectedRegion === group.id}
              onClick={() => setSelectedRegion(group.id)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors min-h-[40px] ${
                selectedRegion === group.id
                  ? "bg-[#0A1D42] text-white shadow-sm"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-slate-300 hover:text-[#0A1D42]"
              }`}
            >
              {group.region}（{group.count}）
            </button>
          ))}
        </div>

        {/* Architectural Coverage Table (Mirrors PDF Page 3) */}
        <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm">
          <div className="grid grid-cols-12 bg-[#0A1D42] text-white px-5 sm:px-7 py-3.5 text-xs sm:text-sm font-semibold tracking-wide">
            <div className="col-span-4 sm:col-span-3">区域</div>
            <div className="col-span-8 sm:col-span-9">国家和地区（城市或行政区）</div>
          </div>

          <div className="divide-y divide-slate-200">
            {visibleGroups.map((group, idx) => (
              <div
                key={group.id}
                className={`grid grid-cols-12 items-start px-5 sm:px-7 py-5 transition-colors ${
                  idx % 2 === 1 ? "bg-[#F8FBFD]" : "bg-white"
                }`}
              >
                <div className="col-span-12 sm:col-span-3 mb-3 sm:mb-0 flex items-center gap-2">
                  <Globe2 className="w-4 h-4 text-teal-600 flex-shrink-0" aria-hidden="true" />
                  <h3 className="text-base font-bold text-teal-800">{group.region}</h3>
                  <span className="text-xs font-medium text-slate-500 tabular-nums">
                    {group.count} 地
                  </span>
                </div>

                <div className="col-span-12 sm:col-span-9 grid grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-2.5">
                  {group.locations.map((loc) => (
                    <div
                      key={loc}
                      className="inline-flex items-center gap-2 text-sm sm:text-[15px] text-slate-800 font-medium"
                    >
                      <MapPin
                        className="w-3.5 h-3.5 text-sky-600 flex-shrink-0"
                        aria-hidden="true"
                      />
                      <span>{loc}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Advisory Strip */}
        <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 py-4 bg-white rounded-xl border border-slate-200">
          <p className="text-sm text-slate-600">
            如需多个地区的原生家庭住宅 IP，请在开通前与顾问确认各地区的 IP 数量和可选组合。
          </p>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
              if (typeof window !== "undefined") window.history.replaceState(null, "", "#contact");
            }}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-800 whitespace-nowrap"
          >
            确认多地区 IP 组合
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
