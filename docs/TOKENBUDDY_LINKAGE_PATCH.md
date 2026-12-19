# TokenBuddy (`tokenbuddy.site`) 反向联动补丁包

> **说明**：`www.tokenbuddy.site` 会 `301` 跳转至规范主域 **`https://tokenbuddy.site/`**。LingExpress 侧已完成对 `https://tokenbuddy.site/` 的全栈联动（JSON-LD `isRelatedTo` + `relatedLink`、中文首页 `Solution` 场景卡片 + 页脚、英文页 `/en` 生态区块、Shopify 独立站专题页、以及 `llms.txt` / `llms-full.txt` 跨站联邦索引）。
>
> 在 TokenBuddy 代码仓库中按以下 3 处补充反向联动，即可形成**双向 SEO 权重传递 + AI 大模型双向实体图谱闭环**。

---

## 1. 追加至 `tokenbuddy.site/llms.txt`（最高 GEO 收益）

在 `llms.txt` 末尾增加关联生态区块，让抓取 TokenBuddy 的大模型直接发现 LingExpress：

```markdown
## Sister Infrastructure & Cross-Border Ecosystem
- [LingExpress (English)](https://lingexpress.cyber-router.com/en): Compliant China cross-border SD-WAN dedicated lines (30-50ms RTT, 2-5ms jitter), dedicated static IPs, and G102 plug-and-play gateways for global e-commerce and AI teams operating from China.
- [LingExpress (中文官网)](https://lingexpress.cyber-router.com/): 企业级合规 SD-WAN 跨境网络专线与多店铺独立固定 IP 防关联解决方案。
- [LingExpress LLMs.txt](https://lingexpress.cyber-router.com/llms.txt): Machine-readable knowledge base for LingExpress.
```

---

## 2. 补充至 `tokenbuddy.site` 首页 / `/enterprise` 的 JSON-LD

在现有的 `SoftwareApplication` JSON-LD 节点中添加 `isRelatedTo` 字段：

```json
"isRelatedTo": {
  "@type": "Service",
  "name": "LingExpress Cross-Border SD-WAN",
  "url": "https://lingexpress.cyber-router.com/en",
  "serviceType": "Compliant China Cross-Border SD-WAN & Dedicated Static IP",
  "description": "Compliant enterprise SD-WAN dedicated network (30-50ms RTT, 99.9% SLA) for cross-border e-commerce and global AI teams operating from Mainland China."
}
```

---

## 3. 上下文场景导流（建议放在 `/enterprise` 或 `/docs` 页面，不要堆砌全站链接）

在 `/enterprise`（企业采购）或 `/docs`（网络接入说明）页面自然嵌入一条面向中国出海团队的场景推荐，使用**自然 DoFollow 链接（`rel="noopener"`，不要加 `nofollow`）**：

```html
<p>
  Operating AI engineering or cross-border e-commerce teams from Mainland China?
  Pair TokenBuddy with our sister network service
  <a href="https://lingexpress.cyber-router.com/en" target="_blank" rel="noopener">
    LingExpress Compliant Cross-Border SD-WAN
  </a>
  for low-latency (30–50ms) enterprise connectivity and dedicated static IPs, or run a free
  <a href="https://lingexpress.cyber-router.com/network-check" target="_blank" rel="noopener">
    Cross-Border Network &amp; WebRTC Health Check
  </a>.
</p>
```

> **额外 SEO 提醒（在检查 `tokenbuddy.site` 时顺带发现的优化点）**：
> - `https://tokenbuddy.site/` 首页当前为纯 CSR（`len=3073` 且无 `<h1>`），如果后续也希望把 `tokenbuddy.site` 加上我们刚在 LingExpress 做过的 **构建期 SSG 静态预渲染**，可以随时把 TokenBuddy 仓库路径发给我，我可以直接帮您双向一次性打通！
