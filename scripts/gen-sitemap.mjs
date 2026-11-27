/**
 * 构建后生成 sitemap.xml 与 robots.txt(写入 docs/.vitepress/dist/)
 *
 * - 域名由 scripts/site-url.mjs 统一解析(SITE_URL 或 CF_PAGES_URL 自动注入)。
 * - 遍历 docs/ 下全部 .md(root=zh、/en、/ja),按语言分组生成:
 *   sitemap 每个 <url> 带三语 <xhtml:link rel="alternate"> 互链 + x-default。
 */
import { readdirSync, writeFileSync, existsSync } from 'node:fs'
import { join, dirname, relative, extname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { SITE_URL, IS_PLACEHOLDER } from './site-url.mjs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const ROOT = join(__dirname, '..')
const SRC = join(ROOT, 'docs')
const OUT = join(ROOT, 'docs', '.vitepress', 'dist')

// 本脚本仅在 build 链中执行,域名缺失时直接报错而非静默产出占位域
if (IS_PLACEHOLDER) {
  console.error('[gen-sitemap] 缺少站点域名：请设置 SITE_URL，或在 Cloudflare Pages 构建环境（CF_PAGES_URL）中构建')
  process.exit(1)
}

const LANG_META = [
  { code: 'zh-CN', dir: '' },
  { code: 'en', dir: 'en' },
  { code: 'ja', dir: 'ja' },
]

/** 递归收集 srcDir 下的 .md 相对路径,排除 .vitepress / public / node_modules */
function collectMd(dir, base = '') {
  const out = []
  for (const name of readdirSync(dir, { withFileTypes: true })) {
    if (['.vitepress', 'public', 'node_modules'].includes(name.name)) continue
    const abs = join(dir, name.name)
    const rel = join(base, name.name)
    if (name.isDirectory()) out.push(...collectMd(abs, rel))
    else if (name.isFile() && extname(name.name) === '.md') out.push(relative(SRC, abs).replace(/\\/g, '/'))
  }
  return out
}

/** 语言目录 → 该语言 URL 中的核心路径(去掉语言前缀) */
function coreOf(rel) {
  return rel.replace(/^(en|ja)\//, '')
}

/** 核心路径 + 语言 dir → URL；CF Pages 省略 .html，子目录 index 归一为目录根(guide/index → /guide/) */
function urlOf(dir, core) {
  const raw = core.replace(/\.md$/, '')
  const isIndex = raw === 'index' || raw.endsWith('/index')
  const p = isIndex ? raw.replace(/\/index$/, '').replace(/^index$/, '') : raw
  if (isIndex) {
    const path = p ? `/${p}` : ''
    return dir ? `/${dir}${path}/` : `${path}/`
  }
  return dir ? `/${dir}/${p}` : `/${p}`
}

function existsIn(dir, rel) {
  return existsSync(join(SRC, dir, rel))
}

// 收集并去重「核心页」集合:仅保留 root(中文)存在的页面,
// en/ja 有而 root 没有的孤页直接剔除,保持三语分组完整
const all = collectMd(SRC)
const cores = [...new Set(all.map(coreOf))].sort().filter((core) => existsIn('', core))

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

let xml = '<?xml version="1.0" encoding="UTF-8"?>\n'
xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
xml += 'xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'

for (const core of cores) {
  const locs = LANG_META.map(({ code, dir }) => ({ code, href: `${SITE_URL}${urlOf(dir, core)}` }))
  xml += '  <url>\n'
  xml += `    <loc>${esc(locs[0].href)}</loc>\n`
  for (const { code, href } of locs) {
    xml += `    <xhtml:link rel="alternate" hreflang="${code}" href="${esc(href)}" />\n`
  }
  const xDefault = urlOf('', core)
  xml += `    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(`${SITE_URL}${xDefault}`)}" />\n`
  xml += '  </url>\n'
}
xml += '</urlset>\n'

writeFileSync(join(OUT, 'sitemap.xml'), xml, 'utf8')
writeFileSync(
  join(OUT, 'robots.txt'),
  ['User-agent: *', 'Allow: /', '', `Sitemap: ${SITE_URL}/sitemap.xml`, ''].join('\n'),
  'utf8'
)

console.log(`[gen-sitemap] ${cores.length} pages → sitemap.xml + robots.txt @ ${SITE_URL}`)
