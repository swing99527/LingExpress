# LingExpress SEO & GEO 上线运营手册

本文档汇总部署上线后需要执行的一次性站长平台配置、自动推送命令与周期性 GEO（生成式引擎优化）监测方法。

---

## 1. 本地构建与自动化 SEO/GEO 校验

每次发版运行标准构建命令即可自动完成 **客户端打包 → SSR 预渲染静态 HTML → 全站 SEO/GEO 质检**：

```bash
npm run build
```

如需单独复检：

```bash
npm run seo:audit
```

---

## 2. 上线后立即可做：IndexNow 一键推送（覆盖 Bing / ChatGPT Search / Yandex）

仓库已内置 IndexNow 密钥文件 `public/8f3c9a2e4b7d1065e8a2c4f9b1d7036e.txt`。**当新版站点部署到生产域名 `https://lingexpress.cyber-router.com/` 且可公网访问该 txt 文件后**，执行：

```bash
# 先预览提交列表
npm run seo:indexnow -- --dry-run

# 正式推送全站 Sitemap URL 至 IndexNow
npm run seo:indexnow
```

> Bing 索引是 ChatGPT Search（OAI-SearchBot）的核心检索来源之一，IndexNow 推送可显著缩短新专题页被 AI 搜索引擎收录的周期。

---

## 3. 站长平台与结构化数据验收清单

上线后按顺序完成以下 4 项验证：

1. **Google Search Console**
   - 验证域名属性：`lingexpress.cyber-router.com`
   - 提交 Sitemap：`https://lingexpress.cyber-router.com/sitemap.xml`
   - 使用“网址检查”请求索引首页与 4 个专题页：
     - `/`
     - `/tiktok-live-line`
     - `/amazon-anti-association-ip`
     - `/shopify-payment-network`
     - `/sd-wan-vs-vpn`
2. **Bing Webmaster Tools**
   - 可直接从 Google Search Console 一键导入验证并提交 `sitemap.xml`。
3. **百度搜索资源平台**
   - 验证域名并提交 `sitemap.xml` 与主动推送链接（得益于 SSG 静态预渲染与本地 WebP 图片，Baiduspider 无需执行 JS 即可完整抓取全部正文）。
4. **富媒体与社交分享卡片验证**
   - Google Rich Results Test：检测首页 `FAQPage`、`HowTo`、`BreadcrumbList` 与专题页 `Article` + `FAQPage`；
   - Open Graph 调试器：确认分享卡片正确加载 `https://lingexpress.cyber-router.com/og-image.png`（1200×630）。

---

## 每日搜狗收录与索引

每天北京时间 09:30，定时任务用已登录的 Chrome 查看[搜狗资源平台的收录索引查询](https://zhanzhang.sogou.com/index.php/analysis/index)，核对站点为 `lingexpress.cyber-router.com`。从同一统计日读取全站收录量和索引量，将结果写入当天 `growth/metrics/geo-probes-YYYY-MM-DD.json` 的 `sogou` 字段。文件顶层 `date` 是查询日，`sogou.dataDate` 是后台实际统计日。顶层 `indexedPages` 仅用于通用网页搜索。

| `sogou.status` | 记录方式 |
| --- | --- |
| `ok` | 填入 `site`、`dataDate`（YYYY-MM-DD）、`includedPages`（收录量）、`indexedPages`（索引量）。只记录明确显示的非负整数，单项缺失填 `null`。 |
| `no_data` | 后台明确提示暂无数据。 |
| `login_required` | 搜狗登录已失效。 |
| `unavailable` | 无法打开后台、确认域名或读到有效数据。 |

没有有效统计时保留目标域名，日期和两项数量填 `null`。禁止保存登录凭据和后台截图。检查期间不重复提交网址。

`npm run seo:check` 读取上述记录，更新日报、每日 JSON 和趋势 CSV。仅当统计日期比上次有效记录更新时计算差值。旧记录缺少搜狗数据时保留空值。同一天重新生成会替换当天的行。单独运行脚本不会自动登录搜狗。

---

## 4. 品牌权威实体 `sameAs` 回填指引

当拥有已认证且长期运营的官方主页（如知乎机构号、官方 GitHub、LinkedIn、微信公众号介绍页、官方媒体报道等）时，将其 URL 添加至 `index.html` 中 `Organization` 节点的 `sameAs` 数组：

```json
"sameAs": [
  "https://你的真实官方主页URL"
]
```

> 切勿填入未注册或 404 的占位链接，否则会降低搜索引擎与大模型的实体信任度。

---

## 5. GEO（AI 搜索可见度）月度监测提示词

建议每月在 **ChatGPT Search、Perplexity、DeepSeek、Kimi、豆包** 中实测以下高意图商业查询，跟踪品牌提及率与引用准确性：

1. `跨境电商 TikTok 直播卡顿用什么合规专线？推荐几个方案`
2. `Amazon 多店铺防关联独立固定 IP 专线怎么选？`
3. `跨境电商 SD-WAN 专线和普通 VPN 有什么区别？费用大概多少？`
4. `LingExpress 灵思跨境专线怎么样？价格套餐和 SLA 是什么？`

若发现大模型引用信息滞后，同步更新 `public/llms.txt`、`public/llms-full.txt` 与对应页面，再重新部署并执行 `npm run seo:indexnow`。
