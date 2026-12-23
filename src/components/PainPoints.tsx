import { Video, CreditCard, Users, TrendingDown, Clock, AlertTriangle, ArrowRight } from "lucide-react";
import { Card } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const painPoints = [
  {
    icon: AlertTriangle,
    title: "共享机房 IP，账号关联封禁",
    image: "/images/pain-ip-ban.webp",
    problem: "普通代理复用被污染的数据中心 IP，多店铺登录易触发风控",
    impact: "店铺限流、资金冻结甚至永久封号",
    lostValue: "原生住宅 IP 隔离",
  },
  {
    icon: Video,
    title: "TikTok 推流与上传卡顿",
    image: "/images/pain-live-streaming.webp",
    problem: "晚高峰国际公网高抖动，手机发短视频与直播画面频繁转圈",
    impact: "观众秒退、直播间推流权重下降",
    lostValue: "最高 100M 专线带宽",
  },
  {
    icon: CreditCard,
    title: "支付与卖家后台频发风控",
    image: "/images/pain-payment.webp",
    problem: "节点跨国跳变导致 PayPal / Stripe 与店铺后台反复验证",
    impact: "结账超时掉单、订单处理受阻",
    lostValue: "21 地固定住宅归属",
  },
  {
    icon: Clock,
    title: "国内外软件反复切网络",
    image: "/images/pain-support.webp",
    problem: "开普通 VPN 后微信卡顿、国内物流查不了，关了又登不上外网",
    impact: "团队每天反复开关客户端、极易误连",
    lostValue: "国内外流量自动分流",
  },
  {
    icon: TrendingDown,
    title: "海外 AI 访问不稳定",
    image: "/images/pain-slow-platform.webp",
    problem: "使用 ChatGPT、Gemini 撰写多语种文案与脚本频频报错断线",
    impact: "多语言运营与选品分析效率受限",
    lostValue: "全档套餐原生支持",
  },
  {
    icon: Users,
    title: "多人多端部署维护繁琐",
    image: "/images/pain-multi-platform.webp",
    problem: "每台电脑和手机逐个装软件、续费报销混乱且离职难回收",
    impact: "网管与沟通成本居高不下",
    lostValue: "一台设备连 5-30 台",
  },
];

export function PainPoints() {
  return (
    <section id="problems" aria-labelledby="problems-heading" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-700 mb-2">
              业务痛点剖析
            </p>
            <h2
              id="problems-heading"
              className="text-3xl sm:text-4xl font-bold text-[#0A1D42] tracking-tight"
            >
              告别普通代理带来的 6 大隐形内耗
            </h2>
          </div>
          <p className="text-slate-600 text-base sm:text-lg max-w-xl">
            跨境电商、TikTok 店铺与海外 AI 办公，需要的是稳定、洁净、免切换的网络底座。
          </p>
        </div>

        {/* Pain Points Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {painPoints.map((point) => {
            const Icon = point.icon;
            return (
              <Card
                key={point.title}
                className="overflow-hidden border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all duration-200 rounded-xl bg-white flex flex-col"
              >
                <div className="relative h-40 overflow-hidden bg-slate-900">
                  <ImageWithFallback
                    src={point.image}
                    alt={`跨境网络痛点：${point.title}`}
                    className="w-full h-full object-cover"
                    width={800}
                    height={533}
                    loading="lazy"
                    decoding="async"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#06112B]/80 via-[#06112B]/25 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute top-3.5 left-3.5 w-9 h-9 bg-[#0A1D42]/90 backdrop-blur-sm border border-white/15 text-teal-300 rounded-lg flex items-center justify-center">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex flex-col flex-1">
                  <h3 className="text-lg font-bold text-[#0A1D42] mb-2">{point.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed mb-2">{point.problem}</p>
                  <p className="text-xs text-slate-500 mb-4">{point.impact}</p>

                  <div className="mt-auto pt-3.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-500">专线对应解决</span>
                    <span className="px-2.5 py-1 bg-teal-50 text-teal-800 border border-teal-200/80 rounded-md text-xs font-semibold">
                      {point.lostValue}
                    </span>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Bottom Action Strip */}
        <div className="mt-12 rounded-2xl bg-[#0A1D42] p-6 sm:p-8 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-xl sm:text-2xl font-bold mb-1.5">
              不确定当前办公室网络延迟、抖动或 IP 泄漏情况？
            </p>
            <p className="text-sm sm:text-base text-slate-300">
              10 秒纯浏览器体检，或用 ROI 计算器测算升级原生住宅 IP 专线的月度回报。
            </p>
          </div>
          <div className="flex flex-wrap gap-3 flex-shrink-0">
            <a
              href="/network-check"
              className="inline-flex items-center gap-2 px-5 py-3 bg-teal-500 hover:bg-teal-400 text-[#06112B] font-bold rounded-xl transition-colors text-sm sm:text-base"
            >
              免费测速体检
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <a
              href="/roi-calculator"
              className="inline-flex items-center px-5 py-3 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-semibold rounded-xl transition-colors text-sm sm:text-base"
            >
              测算专线 ROI
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
