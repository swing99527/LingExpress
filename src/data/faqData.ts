export interface FAQItem {
  question: string;
  answer: string;
  category: string;
}

export const faqItems: FAQItem[] = [
  {
    category: "专线与 VPN 对比",
    question: "LingExpress 跨境专线与普通 VPN 有什么本质区别？为什么价格更高？",
    answer:
      "普通 VPN 依赖共享公网节点，时延高（150-200ms）、抖动大（20-30ms），容易导致直播卡顿与多店铺 IP 关联封号。LingExpress 采用合规备案的企业级 SD-WAN 专线，网络时延稳定在 30-50ms、抖动 2-5ms，并集成独立固定 IP、G102 硬件网关、AI 智能客服、多平台数据聚合与 7×24h 专家支持，面向商业生产级运营。",
  },
  {
    category: "账号防关联",
    question: "多店铺使用 LingExpress 如何防止 Amazon、TikTok Shop 或 Shopify 账号 IP 关联？",
    answer:
      "LingExpress 为每个跨境店铺分配独立固定 IP，并确保 IP 地理位置与目标市场精准匹配，配合智能路由隔离策略自动生效，从网络底层消除多账号共用出口 IP 引发的平台风控与封号风险。",
  },
  {
    category: "硬件与部署",
    question: "G102 智能网关硬件设备需要额外购买吗？部署是否需要专业 IT 人员？",
    answer:
      "不需要额外购买。基础方案包含智能网关硬件租用，专业方案包含硬件买断，企业方案支持多硬件设备定制。设备顺丰包邮，开箱插上网线即可覆盖团队多台终端，无需专职技术人员。",
  },
  {
    category: "试用与退款",
    question: "可以先试用再决定吗？不满意如何退款？",
    answer:
      "可以。专业方案提供 7 天免费试用，全部方案均支持按月付费、随时取消，并承诺 7 天无理由全额退款，零风险验证实际网络与业务效果。",
  },
  {
    category: "性能与效果",
    question: "开通跨境专线后，TikTok 直播卡顿和 PayPal/Stripe 支付失败能改善到什么程度？",
    answer:
      "在标准企业级专线环境下，TikTok/YouTube 直播首帧时间小于 2 秒、互动延迟小于 200ms、卡顿率小于 1%；PayPal/Stripe 支付通道成功率可由约 60% 稳定提升至 95% 以上，高优链路目标可达 99.5%。",
  },
  {
    category: "SLA 与支持",
    question: "技术支持和故障应急响应速度有多快？",
    answer:
      "专业方案与企业方案配备 7×24 小时专属技术支持，故障响应时间小于 30 分钟；基础方案提供工作日快速技术支持，并可预约免费网络诊断。",
  },
  {
    category: "合规与安全",
    question: "LingExpress 跨境专线是否合法合规？数据安全如何保障？",
    answer:
      "完全合法合规。LingExpress 严格遵循《中华人民共和国网络安全法》《数据安全法》《个人信息保护法》，跨境专线经由合规备案通道建设，采用 TLS 加密传输与 ISO/IEC 27001 标准数据中心，并支持面向欧洲客户的 GDPR 合规指引。",
  },
  {
    category: "套餐选型",
    question: "不同规模的跨境电商团队应该如何选择套餐？",
    answer:
      "月 GMV 10-50 万、5-10 台设备的初创团队推荐基础方案（¥699/月，含 2 个独立 IP）；月 GMV 50-300 万、需要 AI 智能客服与多平台聚合的成长团队推荐专业方案（¥1,699/月，含 5 个独立 IP 且支持 7 天免费试用）；月 GMV 300 万+ 或有私有化及无限 IP 需求的企业推荐企业定制方案。",
  },
];
