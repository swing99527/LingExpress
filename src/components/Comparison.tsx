import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Check, X, Zap, Activity, Shield, Briefcase, Server, Clock } from "lucide-react";

export function Comparison() {
  const comparisonData = [
    {
      metric: "响应速度（网络 RTT 时延）",
      icon: Zap,
      vpn: { value: "150-200ms", status: "bad", desc: "公网转发，忽高忽低" },
      lingexpress: { value: "30-50ms", status: "good", desc: "SD-WAN 专线稳定快速" }
    },
    {
      metric: "画面流畅度（网络抖动）",
      icon: Activity,
      vpn: { value: "20-30ms", status: "bad", desc: "直播易卡顿丢包" },
      lingexpress: { value: "2-5ms", status: "good", desc: "直播卡顿率 < 1%" }
    },
    {
      metric: "账号安全性（合规与 IP）",
      icon: Shield,
      vpn: { value: "共享动态 IP / 高风险", status: "bad", desc: "易触发平台关联封号" },
      lingexpress: { value: "合规备案 + 独立固定 IP", status: "good", desc: "每店铺物理/路由隔离" }
    },
    {
      metric: "网络可用性（SLA 保障）",
      icon: Clock,
      vpn: { value: "无 SLA 保障", status: "bad", desc: "高峰期频繁断连" },
      lingexpress: { value: "99.9% - 99.95% SLA", status: "good", desc: "7×24h 专家 30 分钟响应" }
    },
    {
      metric: "团队部署方式",
      icon: Server,
      vpn: { value: "终端逐台装软件", status: "bad", desc: "维护繁琐易掉线" },
      lingexpress: { value: "G102 智能网关即插即用", status: "good", desc: "插电联网覆盖全团队设备" }
    },
    {
      metric: "推荐用途",
      icon: Briefcase,
      vpn: { value: "个人临时浏览", status: "bad", desc: "轻量非商用" },
      lingexpress: { value: "跨境核心生产业务", status: "good", desc: "直播、独立站与多店铺运营" }
    }
  ];

  return (
    <section
      id="comparison"
      aria-labelledby="comparison-heading"
      className="py-20 bg-gradient-to-br from-gray-50 to-blue-50"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 id="comparison-heading" className="mb-4 text-gray-900">
            为什么 LingExpress 跨境专线是您的唯一正确选择？
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            带宽大 ≠ 体验好。跨境电商与海外直播的核心是低时延、低抖动与独立固定 IP，这正是合规 SD-WAN 专线的强项
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <Table>
            <caption className="sr-only">
              LingExpress 灵思跨境专线（SD-WAN）与普通 VPN 在网络时延、抖动、独立 IP 合规性、SLA 与部署方式上的核心指标对比
            </caption>
            <TableHeader>
              <TableRow className="bg-gray-100">
                <TableHead className="w-1/4">对比指标</TableHead>
                <TableHead className="w-[37.5%] text-center bg-gray-200">
                  <div className="flex items-center justify-center gap-2">
                    <X className="w-5 h-5 text-red-500" aria-hidden="true" />
                    <span>普通 VPN</span>
                  </div>
                </TableHead>
                <TableHead className="w-[37.5%] text-center bg-blue-600 text-white">
                  <div className="flex items-center justify-center gap-2">
                    <Check className="w-5 h-5" aria-hidden="true" />
                    <span>LingExpress 跨境专线</span>
                  </div>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {comparisonData.map((row, index) => {
                const Icon = row.icon;
                return (
                  <TableRow key={index} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-5 h-5 text-gray-600" aria-hidden="true" />
                        </div>
                        <span>{row.metric}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-center bg-red-50/50">
                      <div className="py-2">
                        <div className="text-red-600 mb-1">{row.vpn.value}</div>
                        <div className="text-sm text-gray-500">{row.vpn.desc}</div>
                      </div>
                    </TableCell>
                    <TableCell className="text-center bg-blue-50/50">
                      <div className="py-2">
                        <div className="text-blue-600 mb-1">{row.lingexpress.value}</div>
                        <div className="text-sm text-gray-600">{row.lingexpress.desc}</div>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>

        <div className="mt-8 text-center space-y-4">
          <div className="inline-block bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-xl shadow-lg">
            <p className="text-xl">做正经生意，用专业网络 🚀</p>
          </div>
          <div>
            <a
              href="/sd-wan-vs-vpn"
              className="inline-flex items-center gap-1 text-blue-700 hover:text-blue-900 underline underline-offset-4 text-sm sm:text-base"
            >
              查看完整《SD-WAN 跨境专线 vs 普通 VPN 8 维度技术与合规对比》 →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
