export interface RegionGroup {
  id: string;
  region: string;
  count: number;
  locations: string[];
}

export interface PricingTier {
  id: string;
  name: string;
  bandwidth: string;
  bandwidthLabel: string;
  residentialIps: string;
  ipCount: number;
  devices: string;
  price: string;
  priceNum: number;
  recommended?: boolean;
  badge?: string;
  scenarioTitle: string;
  scenarioDesc: string;
  highlights: string[];
  cta: string;
}

export const HERO_METRICS = [
  { value: "21", label: "个国家和地区", sub: "原生家庭住宅 IP 覆盖" },
  { value: "599", label: "元/月起", sub: "含硬件接入与流量自动分流" },
  { value: "24", label: "小时售后服务", sub: "断网/异常/网速随时排查" },
] as const;

export const REGION_GROUPS: RegionGroup[] = [
  {
    id: "east-asia",
    region: "东亚",
    count: 4,
    locations: ["中国香港", "中国台湾", "日本（东京）", "韩国（首尔）"],
  },
  {
    id: "southeast-asia",
    region: "东南亚",
    count: 6,
    locations: [
      "新加坡",
      "泰国",
      "越南（河内）",
      "马来西亚（吉隆坡）",
      "印度尼西亚",
      "菲律宾",
    ],
  },
  {
    id: "europe",
    region: "欧洲",
    count: 6,
    locations: [
      "英国（伦敦）",
      "法国（巴黎）",
      "德国（黑森州）",
      "西班牙（阿拉贡）",
      "意大利（伦巴第）",
      "俄罗斯",
    ],
  },
  {
    id: "americas",
    region: "美洲",
    count: 3,
    locations: ["加拿大", "墨西哥", "巴西（里约热内卢）"],
  },
  {
    id: "west-asia",
    region: "西亚",
    count: 1,
    locations: ["沙特阿拉伯（利雅得）"],
  },
  {
    id: "oceania",
    region: "大洋洲",
    count: 1,
    locations: ["澳大利亚（悉尼）"],
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: "basic",
    name: "基础版",
    bandwidth: "20M",
    bandwidthLabel: "日常运营",
    residentialIps: "1 个",
    ipCount: 1,
    devices: "5-8 台",
    price: "599",
    priceNum: 599,
    scenarioTitle: "20M · 日常运营",
    scenarioDesc: "主要处理商品上架、订单查询、客服回复和 AI 写作。",
    highlights: [
      "20M 跨境专线带宽",
      "1 个原生家庭住宅 IP（21 地可选）",
      "支持 5-8 台电脑与手机同时连接",
      "Wi-Fi + 网线双接入，国内外流量自动分流",
      "支持跨境电商、TikTok 店铺、ChatGPT 与 Gemini",
      "24 小时售后服务保障",
    ],
    cta: "咨询开通基础版",
  },
  {
    id: "advanced",
    name: "进阶版",
    bandwidth: "50M",
    bandwidthLabel: "团队协作",
    residentialIps: "3 个",
    ipCount: 3,
    devices: "8-15 台",
    price: "1,299",
    priceNum: 1299,
    recommended: true,
    badge: "团队推荐",
    scenarioTitle: "50M · 团队协作",
    scenarioDesc: "多人同时运营店铺，经常上传商品图和短视频。",
    highlights: [
      "50M 跨境专线带宽",
      "3 个原生家庭住宅 IP（支持多地区组合）",
      "支持 8-15 台电脑、手机与平板同时连接",
      "Wi-Fi + 网线双接入，国内外流量自动分流",
      "支持多店铺防关联隔离、TikTok 短视频上传与海外 AI",
      "24 小时售后服务保障与优先故障排查",
    ],
    cta: "咨询开通进阶版",
  },
  {
    id: "pro",
    name: "专业版",
    bandwidth: "100M",
    bandwidthLabel: "批量上传",
    residentialIps: "5 个",
    ipCount: 5,
    devices: "15-30 台",
    price: "1,899",
    priceNum: 1899,
    badge: "高并发首选",
    scenarioTitle: "100M · 批量上传",
    scenarioDesc: "多台设备同时传输素材，常上传高清视频或大文件。",
    highlights: [
      "100M 高速跨境专线带宽",
      "5 个原生家庭住宅 IP（支持多市场矩阵部署）",
      "支持 15-30 台电脑、手机与直播终端同时连接",
      "Wi-Fi + 网线双接入，国内外流量自动分流",
      "适配高频高清视频上传、大文件传输与多店并发运营",
      "24 小时售后服务保障与专属技术支持",
    ],
    cta: "咨询开通专业版",
  },
];

export const BANDWIDTH_GUIDE = [
  {
    bandwidth: "20M",
    tier: "基础版（¥599/月）",
    label: "日常运营",
    description: "主要处理商品上架、订单查询、客服回复和 AI 写作。",
    devices: "5-8 台设备 · 1 个住宅 IP",
  },
  {
    bandwidth: "50M",
    tier: "进阶版（¥1,299/月）",
    label: "团队协作",
    description: "多人同时运营店铺，经常上传商品图和短视频。",
    devices: "8-15 台设备 · 3 个住宅 IP",
  },
  {
    bandwidth: "100M",
    tier: "专业版（¥1,899/月）",
    label: "批量上传",
    description: "多台设备同时传输素材，常上传高清视频或大文件。",
    devices: "15-30 台设备 · 5 个住宅 IP",
  },
] as const;
