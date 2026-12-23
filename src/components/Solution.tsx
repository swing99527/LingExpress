import {
  ShoppingBag,
  Video,
  Sparkles,
  Split,
  Router,
  Wifi,
  Cable,
  ArrowRight,
  CheckCircle2,
  Info,
} from "lucide-react";
import { Card } from "./ui/card";

const scenarios = [
  {
    icon: ShoppingBag,
    title: "跨境电商",
    tag: "卖家后台稳定运营",
    description:
      "登录跨境电商平台的卖家后台，发布商品、更新价格和库存，跟进订单与物流进度，及时回复买家咨询。",
    points: ["独立原生住宅 IP 降低风控关联", "商品上架与后台加载流畅", "订单与买家咨询及时跟进"],
  },
  {
    icon: Video,
    title: "TikTok 店铺",
    tag: "店铺管理与短视频发布",
    description:
      "在 TikTok Shop 卖家中心管理商品、查看订单与销售数据。用手机发布短视频，向买家演示产品用法。",
    points: ["匹配目标市场原生家庭住宅 IP", "手机直连专线 Wi-Fi 即可拍摄上传", "电脑同步操作 TikTok Shop 卖家中心"],
  },
  {
    icon: Sparkles,
    title: "海外 AI 模型",
    tag: "多语种内容与提效",
    description:
      "访问 ChatGPT（GPT 系列）、Gemini 等海外 AI 服务，翻译买家留言，撰写多语种商品介绍和短视频脚本。",
    points: ["三档套餐均支持 ChatGPT 与 Gemini", "高效翻译买家留言与售后沟通", "快速生成多语种 Listing 与短视频脚本"],
  },
];

export function Solution() {
  return (
    <section id="solution" aria-labelledby="solution-heading" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-700 mb-2">
              应用与接入 · 01
            </p>
            <h2
              id="solution-heading"
              className="text-3xl sm:text-4xl font-bold text-[#0A1D42] tracking-tight"
            >
              跨境店铺的日常运营
            </h2>
          </div>
          <p className="text-slate-600 text-base sm:text-lg max-w-xl">
            用手机拍摄商品视频，在电脑上管理店铺，还能借助海外 AI 撰写多语种文案。
          </p>
        </div>

        {/* 3 Core Application Cards */}
        <div className="grid gap-6 md:grid-cols-3 mb-12">
          {scenarios.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.title}
                className="p-6 sm:p-7 bg-white border border-slate-200 hover:border-teal-500/60 hover:shadow-md transition-all duration-200 flex flex-col rounded-xl"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-lg bg-[#0A1D42] text-teal-300 flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-teal-800 bg-teal-50 border border-teal-200/70 px-2.5 py-1 rounded-md">
                    {item.tag}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-[#0A1D42] mb-3">{item.title}</h3>
                <p className="text-slate-600 text-sm sm:text-[15px] leading-relaxed mb-5">
                  {item.description}
                </p>

                <ul className="mt-auto pt-4 border-t border-slate-100 space-y-2.5">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <CheckCircle2
                        className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>

        {/* Smart Traffic Split + Single Device Multi-Terminal Block */}
        <div className="grid gap-6 lg:grid-cols-12 mb-10">
          {/* Domestic / Overseas Traffic Split */}
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 bg-[#F4F8FB] p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-teal-600 text-white flex items-center justify-center flex-shrink-0">
                <Split className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-[#0A1D42]">国内外流量自动分流</h3>
                <p className="text-xs sm:text-sm text-slate-600">
                  设备根据访问目标自动选择线路，国内外应用同时使用，无需手动切换网络
                </p>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mt-6">
              <div className="bg-white rounded-xl p-5 border border-slate-200">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-1.5">
                  LOCAL ROUTE
                </p>
                <h4 className="text-base font-bold text-[#0A1D42] mb-2">国内流量走本地网络</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  用微信沟通、查询国内物流与日常办公系统，全程保持本地宽带直连速度。
                </p>
              </div>

              <div className="bg-[#0A1D42] rounded-xl p-5 border border-[#0A1D42] text-white">
                <p className="text-xs font-bold uppercase tracking-wider text-teal-300 mb-1.5">
                  DEDICATED LINE
                </p>
                <h4 className="text-base font-bold text-white mb-2">海外流量走跨境专线</h4>
                <p className="text-sm text-slate-200 leading-relaxed">
                  管理跨境店铺、运营 TikTok 店铺、使用 ChatGPT / Gemini 海外 AI，自动走原生住宅 IP 专线。
                </p>
              </div>
            </div>
          </div>

          {/* Single Device Multi-Terminal */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-lg bg-[#0A1D42] text-white flex items-center justify-center flex-shrink-0">
                  <Router className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#0A1D42]">一台设备，多端同时上网</h3>
                  <p className="text-xs sm:text-sm text-slate-600">开箱即用，无需每台终端单独配置</p>
                </div>
              </div>

              <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed mb-5">
                手机和平板可连 Wi-Fi，电脑也可接网线。团队成员能同时处理订单、回复买家咨询与上传短视频，单台设备最高支持 15-30 台终端并行在线。
              </p>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200/80">
                  <Wifi className="w-4 h-4 text-teal-700 flex-shrink-0" aria-hidden="true" />
                  <span className="text-xs sm:text-sm font-medium text-slate-800">
                    手机 / 平板连 Wi-Fi
                  </span>
                </div>
                <div className="flex items-center gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200/80">
                  <Cable className="w-4 h-4 text-sky-700 flex-shrink-0" aria-hidden="true" />
                  <span className="text-xs sm:text-sm font-medium text-slate-800">
                    办公电脑接网线
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-slate-100 flex items-start gap-2 text-xs text-slate-500">
              <Info className="w-4 h-4 text-slate-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span>
                专线提供网络接入。平台可用地区、账号权限和订阅要求以各平台规定为准。
              </span>
            </div>
          </div>
        </div>

        {/* Sister Ecosystem: TokenBuddy */}
        <div className="p-5 sm:p-6 bg-slate-50 rounded-xl border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="text-left">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700 mb-1">
              AI 生态联动伙伴
            </p>
            <h3 className="text-slate-900 text-base sm:text-lg font-semibold mb-1">
              需要企业统一发票接入 OpenAI / Claude / Gemini 大模型 API？
            </h3>
            <p className="text-slate-600 text-xs sm:text-sm">
              搭配关联生态产品 <strong className="text-slate-900">TokenBuddy 统一 AI 大模型 API 网关</strong>，一套接口赋能自研跨境 AI 客服、多语言翻译与商品图文/视频脚本生成。
            </p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <a
              href="https://tokenbuddy.site/"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#0A1D42] text-white rounded-lg hover:bg-[#132E63] transition-colors text-xs sm:text-sm font-semibold"
            >
              了解 TokenBuddy API 网关
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="https://tokenbuddy.site/enterprise"
              target="_blank"
              rel="noopener"
              className="inline-flex items-center px-4 py-2.5 bg-white text-[#0A1D42] border border-slate-300 rounded-lg hover:bg-slate-100 transition-colors text-xs sm:text-sm font-semibold"
            >
              企业统一采购方案
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
