import { Card } from "./ui/card";
import {
  ClipboardCheck,
  Router,
  Wifi,
  Headphones,
  Clock,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";

export function Deployment() {
  const steps = [
    {
      step: "01",
      icon: ClipboardCheck,
      title: "确认地区与配置",
      description: "告知目标国家和地区、原生住宅 IP 数量、主要用途及同时上网设备数，确认套餐与组合。",
    },
    {
      step: "02",
      icon: Router,
      title: "预配专线设备发货",
      description: "出厂前预配置所选地区的原生家庭住宅 IP 与智能分流策略，顺丰包邮快速寄达。",
    },
    {
      step: "03",
      icon: Wifi,
      title: "Wi-Fi / 网线即插即用",
      description: "插电联网即可投入使用：手机和平板连 Wi-Fi，电脑接网线，国内外流量自动分流。",
    },
    {
      step: "04",
      icon: Headphones,
      title: "24 小时售后护航",
      description: "如遇设备无法联网、访问异常或网速问题，随时联系售后团队第一时间定位排查。",
    },
  ];

  return (
    <section
      id="deployment"
      aria-labelledby="deployment-heading"
      className="py-20 sm:py-24 bg-[#F4F8FB] border-y border-slate-200/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-700 mb-2">
              开通流程与售后服务
            </p>
            <h2
              id="deployment-heading"
              className="text-3xl sm:text-4xl font-bold text-[#0A1D42] tracking-tight"
            >
              快速开通，24 小时售后全程护航
            </h2>
          </div>
          <p className="text-slate-600 text-base sm:text-lg max-w-xl">
            设备预配好地区与分流策略，无需专职网管，插上网线或连接 Wi-Fi 即可全员上手。
          </p>
        </div>

        {/* 4 Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <Card
                key={item.step}
                className="p-6 bg-white border border-slate-200 hover:border-teal-500/60 hover:shadow-md transition-all duration-200 rounded-xl flex flex-col"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-[#0A1D42] text-teal-300 flex items-center justify-center">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-2xl font-bold text-slate-200 tabular-nums">
                    {item.step}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-[#0A1D42] mb-2">{item.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{item.description}</p>
              </Card>
            );
          })}
        </div>

        {/* Prominent 24h After-Sales Support Card (Mirrors PDF Page 4 Dark Navy Box) */}
        <div className="rounded-2xl bg-[#0A1D42] text-white p-7 sm:p-10 shadow-lg">
          <div className="grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-teal-300 text-xs font-bold uppercase tracking-widest mb-3">
                <Clock className="w-4 h-4" aria-hidden="true" />
                24/7 TECHNICAL SUPPORT
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white mb-3">
                <span className="text-teal-300 tabular-nums">24 小时</span> 售后服务
              </h3>
              <p className="text-slate-200 text-base leading-relaxed mb-4">
                如遇设备无法联网、访问异常或网速问题，可随时联系售后。请告知
                <strong className="text-white font-semibold">
                  故障出现的时间、设备类型和接入方式
                </strong>
                ，方便我们快速排查。
              </p>
              <div className="flex flex-wrap gap-4 text-xs sm:text-sm text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-400" aria-hidden="true" />
                  全天候故障响应
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-400" aria-hidden="true" />
                  远程诊断与分流调优
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-teal-400" aria-hidden="true" />
                  多地区 IP 组合咨询
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white/8 border border-white/15 rounded-xl p-6">
              <h4 className="text-base font-bold text-teal-300 mb-2">开通咨询准备清单</h4>
              <p className="text-sm text-slate-200 leading-relaxed mb-5">
                为了更快为您匹配方案，开通咨询时请告知以下 4 项信息：
              </p>
              <ul className="grid grid-cols-2 gap-2.5 text-sm text-white mb-5">
                <li className="px-3 py-2 rounded-lg bg-white/8 border border-white/10 font-medium">
                  1. 目标地区
                </li>
                <li className="px-3 py-2 rounded-lg bg-white/8 border border-white/10 font-medium">
                  2. IP 数量
                </li>
                <li className="px-3 py-2 rounded-lg bg-white/8 border border-white/10 font-medium">
                  3. 主要用途
                </li>
                <li className="px-3 py-2 rounded-lg bg-white/8 border border-white/10 font-medium">
                  4. 同时上网设备数
                </li>
              </ul>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
                  if (typeof window !== "undefined")
                    window.history.replaceState(null, "", "#contact");
                }}
                className="inline-flex items-center justify-center w-full gap-2 px-5 py-3 rounded-xl bg-teal-500 hover:bg-teal-400 text-[#06112B] font-bold text-sm transition-colors"
              >
                立即填写开通咨询
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
