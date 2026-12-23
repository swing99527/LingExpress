import { Star, Quote } from "lucide-react";
import { Card } from "./ui/card";

const testimonials = [
  {
    name: "张总",
    role: "TikTok Shop 运营负责人",
    company: "进阶版 · 50M / 3 个原生住宅 IP",
    avatar: "/images/avatar-zhang.webp",
    rating: 5,
    quote:
      "换上 LingExpress 后，手机直接连设备 Wi-Fi 发短视频，电脑插网线管 TikTok 卖家中心，国内微信和物流也不卡顿，团队协作效率明显提升。",
    problem: "手机发视频慢、频繁切代理",
    result: "国内外自动分流，短视频上传顺畅",
  },
  {
    name: "李经理",
    role: "独立站与跨境电商主管",
    company: "进阶版 · 50M / 英国+德国住宅 IP",
    avatar: "/images/avatar-li.webp",
    rating: 5,
    quote:
      "以前用共享 VPN 登录店铺和支付后台经常弹验证。现在改用对应国家的原生家庭住宅 IP，后台打开很快，客服还能稳定用 ChatGPT 和 Gemini 回复多语种询盘。",
    problem: "共享 IP 风控验证频发",
    result: "原生住宅 IP 稳定运行，AI 客服提效",
  },
  {
    name: "王老板",
    role: "多店铺跨境公司创始人",
    company: "专业版 · 100M / 5 个原生住宅 IP",
    avatar: "/images/avatar-wang.webp",
    rating: 5,
    quote:
      "我们 20 多台电脑和手机同时上传高清商品素材，100M 专业版完全扛得住。最省心的是 24 小时售后，晚上有问题也能快速协助排查。",
    problem: "多端上传大文件拥堵",
    result: "20+ 设备并行稳定，售后随时响应",
  },
  {
    name: "陈总",
    role: "出海工贸外贸部负责人",
    company: "基础版 · 20M / 5-8 台设备",
    avatar: "/images/avatar-chen.webp",
    rating: 5,
    quote:
      "以前业务员各自买个人 VPN 既难报销又不稳定。现在一台设备 ¥599/月覆盖整个外贸小组，查国内物流和海外客户跟进互不干扰。",
    problem: "个人 VPN 杂乱、易掉线",
    result: "一台设备覆盖全组，透明可控",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-heading" className="py-20 sm:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-8 border-b border-slate-200 mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-teal-700 mb-2">
              客户真实反馈
            </p>
            <h2
              id="testimonials-heading"
              className="text-3xl sm:text-4xl font-bold text-[#0A1D42] tracking-tight"
            >
              来自跨境卖家与出海团队的口碑见证
            </h2>
          </div>
          <p className="text-slate-600 text-base sm:text-lg max-w-xl">
            覆盖跨境电商、TikTok 店铺运营与海外 AI 多语种办公团队的真实使用体验。
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.name}
              className="p-6 sm:p-7 border border-slate-200 hover:border-slate-300 hover:shadow-md transition-all duration-200 rounded-2xl bg-white flex flex-col"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex gap-1" aria-label={`评分 ${testimonial.rating} 星（满分 5 星）`}>
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <Quote className="h-6 w-6 text-slate-200" aria-hidden="true" />
              </div>

              <blockquote className="text-slate-700 mb-6 text-sm sm:text-base leading-relaxed flex-1">
                “{testimonial.quote}”
              </blockquote>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5 p-3.5 bg-[#F4F8FB] rounded-xl border border-slate-200/70">
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 mb-0.5">原痛点</p>
                  <p className="text-xs sm:text-sm font-medium text-rose-700">
                    {testimonial.problem}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-slate-500 mb-0.5">改善效果</p>
                  <p className="text-xs sm:text-sm font-semibold text-teal-800">
                    {testimonial.result}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3.5 pt-4 border-t border-slate-100">
                <img
                  src={testimonial.avatar}
                  alt={`${testimonial.name}（${testimonial.role}）头像`}
                  className="h-11 w-11 rounded-full object-cover flex-shrink-0 border border-slate-200"
                  width={44}
                  height={44}
                  loading="lazy"
                  decoding="async"
                />
                <div className="min-w-0">
                  <p className="text-sm font-bold text-[#0A1D42]">{testimonial.name}</p>
                  <p className="text-xs text-slate-600">{testimonial.role}</p>
                  <p className="text-xs font-medium text-teal-700">{testimonial.company}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Trust Metrics Bar */}
        <div className="mt-12 rounded-2xl border border-slate-200 bg-[#F4F8FB] p-6 sm:p-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-[#0A1D42] tabular-nums mb-1">
                21
              </div>
              <div className="text-xs sm:text-sm text-slate-600">覆盖国家和地区</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-teal-700 tabular-nums mb-1">
                ¥599
              </div>
              <div className="text-xs sm:text-sm text-slate-600">元/月透明起价</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-[#0A1D42] tabular-nums mb-1">
                24h
              </div>
              <div className="text-xs sm:text-sm text-slate-600">全天候售后服务</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-bold text-sky-700 tabular-nums mb-1">
                500+
              </div>
              <div className="text-xs sm:text-sm text-slate-600">服务出海企业客户</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
