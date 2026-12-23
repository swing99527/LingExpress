import { Video, ShoppingBag, Sparkles, Store, Check, X, ArrowRight } from "lucide-react";
import { Card } from "./ui/card";

const useCases = [
  {
    icon: ShoppingBag,
    type: "跨境电商卖家团队",
    recommendedTier: "基础版 ¥599/月 · 20M · 5-8 台",
    mainProblems: [
      "卖家后台登录慢，上架商品与改价效率低",
      "共享 IP 导致店铺安全审核频发",
      "开代理影响微信沟通与国内物流查询",
    ],
    ourSolution: [
      "目标市场原生家庭住宅 IP 稳定登录",
      "国内外流量自动分流，国内软件零干扰",
      "一台设备满足 5-8 台电脑与手机日常运营",
    ],
    guideHref: "/shopify-payment-network",
    guideLabel: "查看独立站与电商专线方案",
  },
  {
    icon: Video,
    type: "TikTok 店铺与短视频团队",
    recommendedTier: "进阶版 ¥1,299/月 · 50M · 8-15 台",
    mainProblems: [
      "手机上传产品演示视频卡顿缓慢",
      "多人同时登录 TikTok Shop 后台易波动",
      "需要多个国家/地区原生住宅 IP 矩阵运营",
    ],
    ourSolution: [
      "50M 专线带宽保障多人协作与短视频上传",
      "3 个原生家庭住宅 IP 灵活覆盖目标站点",
      "手机直连专线 Wi-Fi、电脑接网线并行作业",
    ],
    guideHref: "/tiktok-live-line",
    guideLabel: "查看 TikTok 跨境专线方案",
  },
  {
    icon: Sparkles,
    type: "多语种运营与海外 AI 团队",
    recommendedTier: "基础版 / 进阶版全系支持",
    mainProblems: [
      "访问 ChatGPT、Gemini 频繁受限断连",
      "多语种商品描述、买家留言回复耗时长",
      "员工私自购买各类代理存在安全隐患",
    ],
    ourSolution: [
      "三档套餐原生支持 ChatGPT 与 Gemini 访问",
      "高效翻译买家留言、撰写多语种文案与脚本",
      "统一硬件网关接入，免去个人客户端折腾",
    ],
    guideHref: "/b2b-export-network",
    guideLabel: "查看外贸与出海办公专线方案",
  },
  {
    icon: Store,
    type: "多店铺大卖与批量素材团队",
    recommendedTier: "专业版 ¥1,899/月 · 100M · 15-30 台",
    mainProblems: [
      "多台设备同时传输高清视频与大文件拥堵",
      "跨区域多店铺运营急需多地原生住宅 IP",
      "高峰期一旦断网缺乏及时技术排查支持",
    ],
    ourSolution: [
      "100M 带宽轻松承载 15-30 台设备并发上传",
      "配备 5 个原生住宅 IP，21 个国家和地区任选",
      "24 小时售后服务随时定位排查网络异常",
    ],
    guideHref: "/amazon-anti-association-ip",
    guideLabel: "查看多店铺独立 IP 防关联方案",
  },
];

export function UseCases() {
  return (
    <section id="use-cases" aria-labelledby="use-cases-heading" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-700 mb-2">
              适用客户场景
            </p>
            <h2
              id="use-cases-heading"
              className="text-3xl sm:text-4xl font-bold text-[#0A1D42] tracking-tight"
            >
              不同规模团队，精准匹配专线配置
            </h2>
          </div>
          <p className="text-slate-600 text-base sm:text-lg max-w-xl">
            无论 5 人初创电商小组还是 30 人多店铺运营团队，均可一键匹配对应带宽与住宅 IP。
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {useCases.map((useCase) => {
            const Icon = useCase.icon;
            return (
              <Card
                key={useCase.type}
                className="p-6 sm:p-7 border border-slate-200 hover:border-teal-500/60 hover:shadow-md transition-all duration-200 rounded-2xl bg-white flex flex-col"
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="flex items-center gap-3.5">
                    <div className="w-11 h-11 rounded-xl bg-[#0A1D42] text-teal-300 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-[#0A1D42]">{useCase.type}</h3>
                      <p className="text-xs sm:text-sm font-semibold text-teal-700 mt-0.5 tabular-nums">
                        {useCase.recommendedTier}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 mb-6 flex-1">
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/70">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
                      常见痛点
                    </h4>
                    <ul className="space-y-2">
                      {useCase.mainProblems.map((problem) => (
                        <li
                          key={problem}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-600"
                        >
                          <X
                            className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{problem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-4 rounded-xl bg-teal-50/50 border border-teal-200/70">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-teal-800 mb-3">
                      专线解决方案
                    </h4>
                    <ul className="space-y-2">
                      {useCase.ourSolution.map((solution) => (
                        <li
                          key={solution}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-800"
                        >
                          <Check
                            className="w-4 h-4 text-teal-600 flex-shrink-0 mt-0.5"
                            aria-hidden="true"
                          />
                          <span>{solution}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                  <a
                    href={useCase.guideHref}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0A1D42] hover:text-teal-700 transition-colors"
                  >
                    {useCase.guideLabel}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#pricing"
                    onClick={(e) => {
                      e.preventDefault();
                      document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="text-xs font-semibold text-teal-700 hover:underline"
                  >
                    对比套餐参数
                  </a>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
