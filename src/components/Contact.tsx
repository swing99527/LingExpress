import { useEffect, useState } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { toast } from "sonner";
import { Mail, MessageSquare, Send, CheckCircle2, Copy, MessageCircle, Clock } from "lucide-react";

const VALID_PURPOSES = new Set([
  "跨境电商运营",
  "TikTok 店铺与短视频",
  "海外 AI（ChatGPT/Gemini）",
  "多店铺防关联隔离",
  "外贸 B2B 办公",
  "其他",
  "直播卡顿",
  "支付失败",
  "IP关联",
  "客服响应",
  "平台访问",
  "多平台管理",
]);

const QQ_NUMBER = "258368913";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    phone: "",
    purpose: "",
    plan: "",
    regionsAndIps: "",
    deviceCount: "",
    requirements: "",
  });
  const [attribution, setAttribution] = useState({
    source: "官网直访",
    utm: "",
    referrer: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const searchParams = new URLSearchParams(window.location.search);
    const hashQuery = window.location.hash.includes("?")
      ? new URLSearchParams(window.location.hash.split("?")[1])
      : new URLSearchParams();

    const getParam = (key: string) => hashQuery.get(key) || searchParams.get(key) || "";

    const problemParam = getParam("problem");
    const planParam = getParam("plan");
    const noteParam = getParam("note");
    const sourceParam = getParam("source");
    const utmParts = ["utm_source", "utm_medium", "utm_campaign", "utm_term"]
      .map((k) => {
        const v = getParam(k);
        return v ? `${k}=${v}` : "";
      })
      .filter(Boolean);

    if (problemParam && VALID_PURPOSES.has(problemParam)) {
      setFormData((prev) => ({
        ...prev,
        purpose: prev.purpose || problemParam,
      }));
    }
    if (planParam) {
      setFormData((prev) => ({
        ...prev,
        plan: prev.plan || planParam,
      }));
    }
    if (noteParam) {
      setFormData((prev) => ({
        ...prev,
        requirements: prev.requirements || noteParam,
      }));
    }

    setAttribution({
      source: sourceParam || (utmParts.length ? utmParts.join("&") : "官网直访"),
      utm: utmParts.join("&"),
      referrer: document.referrer || "",
    });

    const onSelectPlan = (e: Event) => {
      const detail = (e as CustomEvent<{ plan?: string }>).detail;
      if (detail?.plan) {
        setFormData((prev) => ({ ...prev, plan: detail.plan || prev.plan }));
      }
    };
    window.addEventListener("lingexpress:select-plan", onSelectPlan);
    return () => window.removeEventListener("lingexpress:select-plan", onSelectPlan);
  }, []);

  const handleCopyQQ = async () => {
    try {
      await navigator.clipboard.writeText(QQ_NUMBER);
      toast.success(`已复制客服 QQ 号：${QQ_NUMBER}`);
    } catch {
      toast.info(`客服 QQ 号：${QQ_NUMBER}`);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.purpose) {
      toast.error("请填写姓名、联系方式和主要用途");
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await fetch("https://formsubmit.co/ajax/lingexpress@cyber-router.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          姓名: formData.name,
          公司或团队: formData.company,
          联系方式: formData.phone,
          主要用途: formData.purpose,
          意向套餐: formData.plan || "待顾问推荐",
          目标地区与IP数量: formData.regionsAndIps || "未填写",
          同时上网设备数量: formData.deviceCount || "未填写",
          补充说明: formData.requirements,
          来源: `LingExpress 官网 (${attribution.source})`,
          UTM参数: attribution.utm || "无",
          来源页面: attribution.referrer || "直接访问",
        }),
      });

      if (!response.ok) {
        throw new Error("网络请求失败");
      }

      toast.success("开通咨询已提交！我们的顾问将尽快与您确认地区 IP 与套餐");
      setFormData({
        name: "",
        company: "",
        phone: "",
        purpose: "",
        plan: "",
        regionsAndIps: "",
        deviceCount: "",
        requirements: "",
      });
    } catch {
      toast.error("提交失败，请稍后再试或直接通过邮箱/QQ联系我们");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-20 sm:py-24 bg-gradient-to-b from-[#0A1D42] to-[#06112B] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-xs font-bold uppercase tracking-widest text-teal-300 mb-2">
            开通咨询与售后联系
          </p>
          <h2
            id="contact-heading"
            className="text-3xl sm:text-4xl font-bold text-white tracking-tight mb-3"
          >
            预约开通跨境网络专线
          </h2>
          <p className="text-slate-300 text-base sm:text-lg">
            请告知您的<strong className="text-white font-semibold">目标地区、IP 数量、主要用途和同时上网的设备数量</strong>，顾问将为您确认可选住宅 IP 组合与套餐报价。
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8">
          {/* Contact Form */}
          <Card className="lg:col-span-7 p-6 sm:p-8 bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-2xl">
            <form
              onSubmit={handleSubmit}
              className="space-y-5"
              aria-label="联系 LingExpress 提交开通咨询"
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="purpose" className="text-slate-100 text-sm font-medium">
                    主要用途 <span className="text-teal-300">*</span>
                  </Label>
                  <Select
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, purpose: value }))}
                    value={formData.purpose}
                  >
                    <SelectTrigger
                      id="purpose"
                      className="mt-2 h-11 bg-white/10 border-white/25 text-white"
                    >
                      <SelectValue placeholder="请选择主要用途" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="跨境电商运营">跨境电商运营（Amazon/Shopify等）</SelectItem>
                      <SelectItem value="TikTok 店铺与短视频">TikTok 店铺与短视频发布</SelectItem>
                      <SelectItem value="海外 AI（ChatGPT/Gemini）">
                        海外 AI（ChatGPT / Gemini）
                      </SelectItem>
                      <SelectItem value="多店铺防关联隔离">多店铺原生住宅 IP 隔离</SelectItem>
                      <SelectItem value="外贸 B2B 办公">外贸 B2B 团队跨境办公</SelectItem>
                      <SelectItem value="直播卡顿">TikTok / YouTube 直播网络优化</SelectItem>
                      <SelectItem value="支付失败">独立站 PayPal / Stripe 支付优化</SelectItem>
                      <SelectItem value="IP关联">多店铺 IP 防关联隔离</SelectItem>
                      <SelectItem value="平台访问">海外平台与社媒访问加速</SelectItem>
                      <SelectItem value="其他">其他跨境网络需求</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="plan" className="text-slate-100 text-sm font-medium">
                    意向套餐（可选）
                  </Label>
                  <Select
                    onValueChange={(value) => setFormData((prev) => ({ ...prev, plan: value }))}
                    value={formData.plan}
                  >
                    <SelectTrigger
                      id="plan"
                      className="mt-2 h-11 bg-white/10 border-white/25 text-white"
                    >
                      <SelectValue placeholder="请选择意向套餐" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="基础版（20M / ¥599/月）">
                        基础版 · 20M / 1 IP / 5-8 台（¥599/月）
                      </SelectItem>
                      <SelectItem value="进阶版（50M / ¥1,299/月）">
                        进阶版 · 50M / 3 IP / 8-15 台（¥1,299/月）
                      </SelectItem>
                      <SelectItem value="专业版（100M / ¥1,899/月）">
                        专业版 · 100M / 5 IP / 15-30 台（¥1,899/月）
                      </SelectItem>
                      <SelectItem value="多地区 IP 组合咨询">
                        需确认多地区住宅 IP 数量与组合
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="regionsAndIps" className="text-slate-100 text-sm font-medium">
                    目标地区与 IP 数量
                  </Label>
                  <Input
                    id="regionsAndIps"
                    name="regionsAndIps"
                    value={formData.regionsAndIps}
                    onChange={handleChange}
                    placeholder="例如：英国伦敦 2 个 + 日本东京 1 个"
                    className="mt-2 h-11 bg-white/10 border-white/25 text-white placeholder:text-slate-400"
                  />
                </div>

                <div>
                  <Label htmlFor="deviceCount" className="text-slate-100 text-sm font-medium">
                    同时上网设备数量
                  </Label>
                  <Input
                    id="deviceCount"
                    name="deviceCount"
                    value={formData.deviceCount}
                    onChange={handleChange}
                    placeholder="例如：6 台电脑 + 4 台手机"
                    className="mt-2 h-11 bg-white/10 border-white/25 text-white placeholder:text-slate-400"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name" className="text-slate-100 text-sm font-medium">
                    您的称呼 <span className="text-teal-300">*</span>
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="请输入您的姓名"
                    className="mt-2 h-11 bg-white/10 border-white/25 text-white placeholder:text-slate-400"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="phone" className="text-slate-100 text-sm font-medium">
                    联系电话 / 微信 / QQ <span className="text-teal-300">*</span>
                  </Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="手机号、微信号或 QQ 号"
                    className="mt-2 h-11 bg-white/10 border-white/25 text-white placeholder:text-slate-400"
                    required
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="company" className="text-slate-100 text-sm font-medium">
                  公司名称 / 团队类型（可选）
                </Label>
                <Input
                  id="company"
                  name="company"
                  value={formData.company}
                  onChange={handleChange}
                  placeholder="例如：跨境独立站团队、TikTok 店铺、外贸出口工厂"
                  className="mt-2 h-11 bg-white/10 border-white/25 text-white placeholder:text-slate-400"
                />
              </div>

              <div>
                <Label htmlFor="requirements" className="text-slate-100 text-sm font-medium">
                  补充说明（可选）
                </Label>
                <Textarea
                  id="requirements"
                  name="requirements"
                  value={formData.requirements}
                  onChange={handleChange}
                  placeholder="如有特殊接入方式、批量上传需求或售后排查说明，可在此补充"
                  className="mt-2 bg-white/10 border-white/25 text-white placeholder:text-slate-400 min-h-24"
                />
              </div>

              <Button
                type="submit"
                className="w-full h-12 bg-teal-500 hover:bg-teal-400 text-[#06112B] font-bold text-base rounded-xl transition-colors"
                size="lg"
                disabled={isSubmitting}
              >
                <Send className="mr-2 h-4 w-4" aria-hidden="true" />
                {isSubmitting ? "提交中..." : "提交开通咨询"}
              </Button>

              <p className="text-xs text-slate-300">
                提交即表示您同意我们的
                <a href="/privacy-policy" className="underline mx-1 text-white hover:text-teal-300">
                  隐私政策
                </a>
                ，我们将严格保护您的业务信息。
              </p>
            </form>
          </Card>

          {/* Direct Contact Channels */}
          <div className="lg:col-span-5 space-y-5">
            <Card className="p-6 bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-2xl">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-teal-500/20 border border-teal-400/30 text-teal-300 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold text-white mb-1">QQ 在线咨询</h3>
                  <p className="text-sm text-slate-300">添加技术顾问 QQ，快速确认地区 IP 与报价</p>
                  <div className="flex flex-wrap items-center gap-3 mt-3">
                    <span className="text-white font-bold tracking-wide text-lg tabular-nums">
                      QQ：{QQ_NUMBER}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyQQ}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/12 hover:bg-white/20 text-xs font-semibold text-white transition-colors min-h-[34px]"
                    >
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      复制 QQ 号
                    </button>
                  </div>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-2xl">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-sky-500/20 border border-sky-400/30 text-sky-300 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-white mb-1">邮件咨询</h3>
                  <p className="text-sm text-slate-300">发送地区、IP 数量与设备数需求至官方邮箱</p>
                  <p className="mt-2">
                    <a
                      href="mailto:lingexpress@cyber-router.com"
                      className="text-teal-300 hover:text-teal-200 font-semibold text-sm sm:text-base hover:underline"
                    >
                      lingexpress@cyber-router.com
                    </a>
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-white/[0.06] backdrop-blur-md border border-white/15 rounded-2xl">
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MessageSquare className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold text-white mb-1">微信扫码咨询（推荐）</h3>
                  <p className="text-sm text-slate-300 mb-3">扫码添加专属顾问，一对一确认套餐</p>
                  <div className="w-32 h-32 bg-white rounded-xl p-1 overflow-hidden">
                    <img
                      src="/images/wechat-qr.webp"
                      alt="LingExpress 灵思跨境专线客服顾问微信二维码"
                      className="w-full h-full object-cover rounded-lg"
                      width={128}
                      height={128}
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>
            </Card>

            <div className="rounded-2xl bg-teal-500/12 border border-teal-400/30 p-6">
              <div className="flex items-center gap-2 text-teal-300 font-bold text-base mb-3">
                <Clock className="w-5 h-5" aria-hidden="true" />
                <span>24 小时售后服务保障</span>
              </div>
              <ul className="space-y-2 text-sm text-slate-200">
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="h-4 w-4 text-teal-300 flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>覆盖 21 个国家和地区原生家庭住宅 IP</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="h-4 w-4 text-teal-300 flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>三档透明月费：¥599 / ¥1,299 / ¥1,899</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2
                    className="h-4 w-4 text-teal-300 flex-shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>无法联网、访问异常或网速问题随时排查</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
