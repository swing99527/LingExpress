import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Check, X, Zap, Shield, Split, Server, Sparkles, Headphones, ArrowRight } from "lucide-react";

export function Comparison() {
  const comparisonData = [
    {
      metric: "IP 类型与纯净度",
      icon: Shield,
      vpn: { value: "共享机房动态 IP", desc: "万人复用，易触发店铺关联与风控" },
      lingexpress: { value: "原生家庭住宅 IP", desc: "21 个国家和地区可选，每档配 1-5 个独立 IP" },
    },
    {
      metric: "国内外访问体验",
      icon: Split,
      vpn: { value: "全局代理 / 手动切换", desc: "开代理微信卡顿，关代理外网断开" },
      lingexpress: { value: "国内外流量自动分流", desc: "微信与国内物流走本地，海外业务走专线" },
    },
    {
      metric: "多设备接入方式",
      icon: Server,
      vpn: { value: "逐台安装代理软件", desc: "电脑/手机维护繁琐，易掉线难管控" },
      lingexpress: { value: "一台专线设备覆盖全组", desc: "支持 Wi-Fi 与网线接入，同时连 5-30 台设备" },
    },
    {
      metric: "带宽与传输稳定性",
      icon: Zap,
      vpn: { value: "共享公网拥堵波动", desc: "150-200ms 时延，上传视频频繁失败" },
      lingexpress: { value: "20M / 50M / 100M 独享专线", desc: "低时延低抖动，支持日常运营至高清批量上传" },
    },
    {
      metric: "海外 AI 与平台适配",
      icon: Sparkles,
      vpn: { value: "ChatGPT / TikTok 频遭拦截", desc: "脏 IP 容易拒绝访问或验证死循环" },
      lingexpress: { value: "全档支持电商 / TikTok / AI", desc: "三档均支持跨境电商、TikTok 店铺、ChatGPT 与 Gemini" },
    },
    {
      metric: "售后与故障排查",
      icon: Headphones,
      vpn: { value: "无售后或工单响应慢", desc: "断网无人处理，直接耽误发货与直播" },
      lingexpress: { value: "24 小时售后服务", desc: "断网、访问异常或网速问题随时响应排查" },
    },
  ];

  return (
    <section
      id="comparison"
      aria-labelledby="comparison-heading"
      className="py-20 sm:py-24 bg-[#F4F8FB] border-y border-slate-200/80"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200 mb-10">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-700 mb-2">
              技术与体验对比 · 03
            </p>
            <h2
              id="comparison-heading"
              className="text-3xl sm:text-4xl font-bold text-[#0A1D42] tracking-tight"
            >
              原生住宅 IP 专线 vs 普通 VPN
            </h2>
          </div>
          <p className="text-slate-600 text-base max-w-xl">
            商用出海的核心在于 IP 纯净度、自动分流与多端稳定承载，而非廉价共享节点。
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <Table className="min-w-[680px]">
              <caption className="sr-only">
                LingExpress 原生家庭住宅 IP 跨境专线与普通 VPN 在 IP 纯净度、流量分流、多设备接入、带宽、海外 AI 支持与 24 小时售后方面的对比
              </caption>
              <TableHeader>
                <TableRow className="border-b border-slate-200 hover:bg-transparent">
                  <TableHead className="w-1/4 py-4 px-5 bg-slate-100 text-[#0A1D42] font-bold">
                    对比维度
                  </TableHead>
                  <TableHead className="w-[37.5%] py-4 px-5 text-center bg-slate-100 text-slate-700 font-bold">
                    <div className="flex items-center justify-center gap-2">
                      <X className="w-4 h-4 text-rose-600" aria-hidden="true" />
                      <span>普通共享 VPN</span>
                    </div>
                  </TableHead>
                  <TableHead className="w-[37.5%] py-4 px-5 text-center bg-[#0A1D42] text-white font-bold">
                    <div className="flex items-center justify-center gap-2">
                      <Check className="w-4 h-4 text-teal-300" aria-hidden="true" />
                      <span>LingExpress 跨境网络专线</span>
                    </div>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {comparisonData.map((row, index) => {
                  const Icon = row.icon;
                  return (
                    <TableRow
                      key={row.metric}
                      className={`border-b border-slate-200/80 ${
                        index % 2 === 1 ? "bg-slate-50/40" : "bg-white"
                      }`}
                    >
                      <TableCell className="py-4 px-5 font-semibold text-[#0A1D42]">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 bg-slate-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <Icon className="w-4 h-4 text-[#0A1D42]" aria-hidden="true" />
                          </div>
                          <span>{row.metric}</span>
                        </div>
                      </TableCell>
                      <TableCell className="py-4 px-5 text-center">
                        <div className="font-semibold text-rose-700 mb-0.5">{row.vpn.value}</div>
                        <div className="text-xs sm:text-sm text-slate-500">{row.vpn.desc}</div>
                      </TableCell>
                      <TableCell className="py-4 px-5 text-center bg-teal-50/45 border-l border-teal-100">
                        <div className="font-bold text-[#0A1D42] mb-0.5">
                          {row.lingexpress.value}
                        </div>
                        <div className="text-xs sm:text-sm text-teal-800">
                          {row.lingexpress.desc}
                        </div>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 bg-white rounded-xl border border-slate-200">
          <p className="text-sm sm:text-base font-semibold text-[#0A1D42]">
            想了解 8 维度底层技术与合规差异？
          </p>
          <a
            href="/sd-wan-vs-vpn"
            className="inline-flex items-center gap-1.5 text-teal-700 hover:text-teal-800 font-semibold text-sm sm:text-base"
          >
            查看《SD-WAN 跨境专线 vs 普通 VPN 8 维度深度对比》
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
