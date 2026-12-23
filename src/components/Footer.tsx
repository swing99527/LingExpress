import { Separator } from "./ui/separator";
import { Logo } from "./Logo";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-[#06112B] text-slate-300 py-14 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Logo className="w-9 h-9" />
              <div className="flex flex-col leading-tight">
                <span className="text-white text-lg font-bold tracking-tight">LingExpress</span>
                <span className="text-xs text-teal-300 font-medium">灵思跨境专线</span>
              </div>
            </div>
            <p className="text-slate-200 font-medium mb-2.5 text-sm sm:text-base">
              面向跨境电商、TikTok 店铺与海外 AI 应用的跨境网络专线
            </p>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-lg">
              配备 21 个国家和地区原生家庭住宅 IP，国内外流量自动分流，一台专线设备支持 Wi-Fi 与网线接入多台电脑和手机，¥599/月起并配备 24 小时售后服务。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-white mb-4 text-sm font-bold uppercase tracking-wider">快速导航</h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#solution" className="text-slate-300 hover:text-teal-300 transition-colors">
                  应用与流量分流
                </a>
              </li>
              <li>
                <a href="#coverage" className="text-slate-300 hover:text-teal-300 transition-colors">
                  覆盖 21 个国家和地区
                </a>
              </li>
              <li>
                <a href="#comparison" className="text-slate-300 hover:text-teal-300 transition-colors">
                  专线 vs 普通 VPN
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-slate-300 hover:text-teal-300 transition-colors">
                  三档套餐报价
                </a>
              </li>
              <li>
                <a href="#deployment" className="text-slate-300 hover:text-teal-300 transition-colors">
                  开通流程与 24h 售后
                </a>
              </li>
              <li>
                <a href="#faq" className="text-slate-300 hover:text-teal-300 transition-colors">
                  常见问题解答
                </a>
              </li>
              <li>
                <a href="#contact" className="text-slate-300 hover:text-teal-300 transition-colors">
                  开通咨询
                </a>
              </li>
            </ul>
          </div>

          {/* Topic Solutions */}
          <div>
            <h2 className="text-white mb-4 text-sm font-bold uppercase tracking-wider">
              专题与工具
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/tiktok-live-line"
                  className="text-slate-300 hover:text-teal-300 transition-colors"
                >
                  TikTok 店铺与跨境直播专线
                </a>
              </li>
              <li>
                <a
                  href="/amazon-anti-association-ip"
                  className="text-slate-300 hover:text-teal-300 transition-colors"
                >
                  多店铺原生住宅 IP 防关联
                </a>
              </li>
              <li>
                <a
                  href="/shopify-payment-network"
                  className="text-slate-300 hover:text-teal-300 transition-colors"
                >
                  独立站支付与客服专线方案
                </a>
              </li>
              <li>
                <a
                  href="/sd-wan-vs-vpn"
                  className="text-slate-300 hover:text-teal-300 transition-colors"
                >
                  SD-WAN 专线 vs 普通 VPN 对比
                </a>
              </li>
              <li>
                <a
                  href="/b2b-export-network"
                  className="text-slate-300 hover:text-teal-300 transition-colors"
                >
                  外贸 B2B 与海外 AI 办公专线
                </a>
              </li>
              <li>
                <a
                  href="/crossborder-line-guide"
                  className="text-slate-300 hover:text-teal-300 transition-colors"
                >
                  2026 跨境合规专线选型指南
                </a>
              </li>
              <li>
                <a href="/guides" className="text-slate-300 hover:text-teal-300 transition-colors">
                  跨境实战指南中心
                </a>
              </li>
              <li>
                <a
                  href="/network-check"
                  className="text-slate-300 hover:text-teal-300 transition-colors"
                >
                  免费网络测速 &amp; WebRTC 体检
                </a>
              </li>
              <li>
                <a
                  href="/roi-calculator"
                  className="text-slate-300 hover:text-teal-300 transition-colors"
                >
                  跨境专线 ROI 计算器
                </a>
              </li>
              <li>
                <a
                  href="/llms-full.txt"
                  className="text-slate-300 hover:text-teal-300 transition-colors"
                >
                  完整产品知识库 (LLMs Full)
                </a>
              </li>
              <li>
                <a
                  href="https://tokenbuddy.site/"
                  target="_blank"
                  rel="noopener"
                  className="text-slate-300 hover:text-teal-300 transition-colors"
                >
                  生态产品：TokenBuddy AI API 网关
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="bg-white/10 mb-7" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-xs sm:text-sm text-slate-400">
          <p>© {currentYear} LingExpress 灵思跨境专线. 版权所有</p>
          <div className="flex flex-wrap justify-center gap-5">
            <a href="/privacy-policy" className="hover:text-teal-300 transition-colors">
              隐私政策
            </a>
            <a href="/terms-of-service" className="hover:text-teal-300 transition-colors">
              服务条款
            </a>
            <a href="/compliance" className="hover:text-teal-300 transition-colors">
              合规声明
            </a>
            <a href="/zh-tw" hrefLang="zh-TW" className="hover:text-teal-300 transition-colors">
              繁體中文
            </a>
            <a href="/en" hrefLang="en" className="hover:text-teal-300 transition-colors">
              English
            </a>
            <a href="/rss.xml" className="hover:text-teal-300 transition-colors">
              RSS
            </a>
            <a href="/llms.txt" className="hover:text-teal-300 transition-colors">
              LLMs.txt
            </a>
            <a href="/sitemap.xml" className="hover:text-teal-300 transition-colors">
              站点地图
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
