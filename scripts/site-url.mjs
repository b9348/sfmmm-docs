/**
 * 站点域名解析（config.mjs / gen-sitemap.mjs / indexnow.mjs 共用）
 *
 * 来源优先级：
 *   1. SITE_URL      —— 显式指定（本地直传 / 自定义域等场景）
 *   2. CF_PAGES_URL  —— Cloudflare Pages 构建时自动注入的部署 URL
 *   3. 占位域        —— 本地 dev，仅用于避免生成非法 URL
 *
 * CF Pages 生产部署时 CF_PAGES_URL = https://<project>.pages.dev；
 * 预览部署时为带 hash 的临时 URL，但 CF 默认给预览部署附加
 * X-Robots-Tag: noindex，因此 canonical 指向预览 URL 不会污染搜索索引。
 */
const PLACEHOLDER = 'sfmmm.example.com'

/** 归一化站点地址：允许省略协议，统一补全为 https:// 并去除尾部斜杠 */
export function normalizeSiteUrl(raw) {
  let u = (raw || '').trim().replace(/\/+$/, '')
  if (!u) u = PLACEHOLDER
  if (!/^https?:\/\//i.test(u)) u = `https://${u}`
  return u
}

/** 解析当前构建应使用的站点域名 */
export function resolveSiteUrl() {
  return normalizeSiteUrl(process.env.SITE_URL || process.env.CF_PAGES_URL)
}

export const SITE_URL = resolveSiteUrl()
/** 是否落到了占位域（生产构建应视为缺失域名） */
export const IS_PLACEHOLDER = SITE_URL.includes(PLACEHOLDER)
