import { Separator } from "./ui/separator";
import { Logo } from "./Logo";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Logo className="w-10 h-10" />
              <div className="flex flex-col">
                <span className="text-white text-xl">LingExpress</span>
                <span className="text-sm text-gray-400">灵思跨境专线</span>
              </div>
            </div>
            <p className="text-gray-400 mb-4">
              专注解决跨境电商网络与运营问题
            </p>
            <p className="text-sm text-gray-500">
              为跨境电商、TikTok/YouTube 直播带货与多店铺出海企业提供合规 SD-WAN 专线、独立固定 IP 防关联与 AI 智能运营一站式解决方案。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-white mb-4 text-base font-medium">快速导航</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#problems" className="hover:text-blue-400 transition-colors">
                  业务痛点
                </a>
              </li>
              <li>
                <a href="#solution" className="hover:text-blue-400 transition-colors">
                  解决方案
                </a>
              </li>
              <li>
                <a href="#comparison" className="hover:text-blue-400 transition-colors">
                  专线 vs VPN 对比
                </a>
              </li>
              <li>
                <a href="#use-cases" className="hover:text-blue-400 transition-colors">
                  客户案例与 ROI
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-blue-400 transition-colors">
                  价格套餐
                </a>
              </li>
              <li>
                <a href="#deployment" className="hover:text-blue-400 transition-colors">
                  14 天部署流程
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-blue-400 transition-colors">
                  常见问题
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-blue-400 transition-colors">
                  联系我们
                </a>
              </li>
            </ul>
          </div>

          {/* Topic Solutions */}
          <div>
            <h2 className="text-white mb-4 text-base font-medium">专题解决方案</h2>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="/tiktok-live-line"
                  className="hover:text-blue-400 transition-colors"
                >
                  TikTok / YouTube 跨境直播专线
                </a>
              </li>
              <li>
                <a
                  href="/amazon-anti-association-ip"
                  className="hover:text-blue-400 transition-colors"
                >
                  Amazon / Shopify 多店铺独立 IP 防关联
                </a>
              </li>
              <li>
                <a
                  href="/shopify-payment-network"
                  className="hover:text-blue-400 transition-colors"
                >
                  独立站 PayPal / Stripe 支付与客服加速
                </a>
              </li>
              <li>
                <a
                  href="/sd-wan-vs-vpn"
                  className="hover:text-blue-400 transition-colors"
                >
                  SD-WAN 跨境专线 vs 普通 VPN 对比
                </a>
              </li>
              <li>
                <a
                  href="/b2b-export-network"
                  className="hover:text-blue-400 transition-colors"
                >
                  外贸 B2B 与科技研发合规专线
                </a>
              </li>
              <li>
                <a
                  href="/crossborder-line-guide"
                  className="hover:text-blue-400 transition-colors"
                >
                  2026 跨境合规专线选型指南
                </a>
              </li>
              <li>
                <a
                  href="/guides"
                  className="hover:text-blue-400 transition-colors"
                >
                  跨境实战指南中心
                </a>
              </li>
              <li>
                <a
                  href="/network-check"
                  className="hover:text-blue-400 transition-colors"
                >
                  跨境网络 &amp; WebRTC 免费体检
                </a>
              </li>
              <li>
                <a
                  href="/roi-calculator"
                  className="hover:text-blue-400 transition-colors"
                >
                  跨境网络损失 &amp; ROI 计算器
                </a>
              </li>
              <li>
                <a
                  href="/llms-full.txt"
                  className="hover:text-blue-400 transition-colors"
                >
                  完整产品知识库 (LLMs Full)
                </a>
              </li>
              <li>
                <a
                  href="https://tokenbuddy.site/"
                  target="_blank"
                  rel="noopener"
                  className="hover:text-blue-400 transition-colors"
                >
                  生态产品：TokenBuddy AI API 网关 ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        <Separator className="bg-gray-700 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
          <p>© {currentYear} LingExpress 灵思跨境专线. 版权所有</p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="/privacy-policy" className="hover:text-blue-400 transition-colors">
              隐私政策
            </a>
            <a href="/terms-of-service" className="hover:text-blue-400 transition-colors">
              服务条款
            </a>
            <a href="/compliance" className="hover:text-blue-400 transition-colors">
              合规声明
            </a>
            <a href="/zh-tw" hrefLang="zh-TW" className="hover:text-blue-400 transition-colors">
              繁體中文
            </a>
            <a href="/en" hrefLang="en" className="hover:text-blue-400 transition-colors">
              English
            </a>
            <a href="/rss.xml" className="hover:text-blue-400 transition-colors">
              RSS
            </a>
            <a href="/llms.txt" className="hover:text-blue-400 transition-colors">
              LLMs.txt
            </a>
            <a href="/sitemap.xml" className="hover:text-blue-400 transition-colors">
              站点地图
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
