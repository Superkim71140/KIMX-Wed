# SKILLS GUIDE — KIMX-Wed

คู่มือเรียกใช้ skill ในโปรเจกต์นี้ (Claude Code / Antigravity)
Claude Code อ่าน skill จาก `.claude/skills/<name>/SKILL.md` — เรียกด้วย `/<name>` หรือพิมพ์ชื่อ skill ใน prompt

> Skills ที่ติด 🔒 = `disable-model-invocation: true` → AI จะไม่เรียกเอง ต้องพิมพ์ `/<name>` เท่านั้น

---

## 🎨 Design / UI-UX

### Main design skills (ใหม่)

| Skill | Path | ใช้เมื่อ | ตัวอย่าง prompt |
|---|---|---|---|
| design-taste-frontend | `.claude/skills/design-taste-frontend/` | Art direction + layout หลักของทั้งเว็บ: สร้าง/รีดีไซน์หน้าให้ระดับ figma.com / x.ai ไม่ “AI slop” | `/design-taste-frontend redesign src/app/about/page.tsx — premium, Thai copy, keep current routes` |
| high-end-visual-design 🔒 | `.claude/skills/high-end-visual-design/` | สไตล์ calm luxury: contrast นุ่ม, whitespace เยอะ, spring motion | `/high-end-visual-design apply to /about hero + services section` |
| emil-design-eng | `.claude/skills/emil-design-eng/` | ปรัชญา design-engineering ของ Emil: polish component, รายละเอียดเล็กๆ | `/emil-design-eng review the Navbar and CTA buttons for polish` |

### Emil Kowalski skill pack (`emilkowalski/skills` — 1 skill ต่อ 1 โฟลเดอร์)

| Skill | ใช้เมื่อ | ตัวอย่าง |
|---|---|---|
| ask-emil 🔒 | ไม่รู้จะใช้ skill ไหน → router ช่วยเลือก | `/ask-emil I want the /about page to feel smoother` |
| animate | สร้าง animation ใหม่ตั้งแต่ศูนย์ (curve, duration, tool) | `/animate fade-up for service cards on scroll` |
| choreograph | หลาย element ขยับพร้อมกันให้ดูเป็นจังหวะเดียว | `/choreograph hero headline + subtitle + CTA entrance` |
| improve-animations | Audit motion ทั้ง codebase + แผนแก้ (read-only) | `/improve-animations audit src/components` |
| review-animations 🔒 | Review โค้ด animation แบบเข้ม | `/review-animations src/components/Hero.tsx` |
| find-animation-opportunities | หาจุดที่ควร animate (read-only) | `/find-animation-opportunities on /about` |
| remove-animations | ตัด animation ที่ไม่จำเป็นออก | `/remove-animations on the pricing page` |
| interrupt-ui | ให้ animation ทุกตัว interrupt ได้ ไม่กระตุก | `/interrupt-ui check mobile menu + modals` |
| animation-performance | animation drop frame / ไม่ลื่น | `/animation-performance hero scroll is janky` |
| animation-vocabulary | แปลคำอธิบาย motion คลุมเครือ → ชื่อเทคนิค | `/animation-vocabulary "the bouncy thing when popover opens"` |
| apple-design | Gesture, spring, drag/sheet สไตล์ Apple | `/apple-design make the mobile drawer feel native` |
| gestures | drag / swipe / sheet ตามนิ้ว 1:1 | `/gestures swipeable testimonial carousel` |
| fix-layout-shift | แก้ CLS (ฟอนต์/รูป/ข้อมูลโหลดแล้วกระโดด) — ใช้คู่ SEO | `/fix-layout-shift on all pages, target CLS 0` |
| break-ui | ป้อนข้อมูลสุดโต่งเพื่อหาจุดที่ UI พัง | `/break-ui contact form + portfolio cards` |
| mobile-native | ให้เว็บบนมือถือรู้สึกเหมือน app | `/mobile-native apply to whole site` |
| prototype 🔒 | สร้างหลายเวอร์ชันของ UI + picker สลับดู | `/prototype 3 variations of the /about hero` |
| pick-ui-library 🔒 | เลือก library (toast, drawer, chart ฯลฯ) | `/pick-ui-library need a command menu` |
| ask-sonner | ใช้ Sonner toast library | `/ask-sonner add success toast to contact form` |
| learn-taste 🔒 | แปลงคำแก้ดีไซน์ในเซสชันเป็นกฎถาวร (DESIGN.md) | `/learn-taste` |
| animate-expo | Animation บน React Native/Expo (ไม่ใช่เว็บ) | — |
| write-swift | เขียน Swift (ไม่เกี่ยวกับเว็บนี้) | — |

### Existing design skills (เดิม — ไม่ได้แตะ)

| Skill | Path | ใช้เมื่อ |
|---|---|---|
| impeccable (adapt, animate, audit, bolder, clarify, colorize, critique, delight, distill, extract, frontend-design, harden, normalize, onboard, optimize, polish, quieter, teach-impeccable) | `.agents/skills/<name>/` + source `impeccable/` + context `.impeccable.md` | ปรับดีไซน์เฉพาะจุด เช่น `/polish`, `/critique`, `/adapt TARGET=/about CONTEXT=mobile` |
| ui-ux-pro-max-skill | `ui-ux-pro-max-skill/ui-ux-pro-max-skill-main/` | ฐานข้อมูล style / palette / font สำหรับเลือก design system |

> ⚠️ ชื่อชน: `animate` มีทั้งของ Emil (`.claude/skills/animate`) และ impeccable (`.agents/skills/animate`). ใน Claude Code `/animate` = ของ Emil. ถ้าต้องการของ impeccable ให้พิมพ์ว่า “use the impeccable animate skill in .agents/skills/animate”.

---

## 🔍 SEO / AEO / GEO

| Skill | Path | ใช้เมื่อ | ตัวอย่าง prompt |
|---|---|---|---|
| seo-geo-aeo | `.claude/skills/seo-geo-aeo/` | Audit เต็ม SEO + GEO (AI search: ChatGPT, Perplexity, Gemini) + AEO (featured snippet / voice) ของ URL → รายงาน .docx/.pdf | `/seo-geo-aeo full audit of https://kimx-web.vercel.app` |
| claude-seo (เดิม) | `.agents/skills/claude-seo/` + plugin `claude-seo/` | แก้ SEO ในโค้ด Next.js: canonical, metadata, `robots.ts`, `sitemap.ts`, CLS 0.0 ตาม `CLAUDE.md` | `/claude-seo fix canonicals + sitemap after the /about redesign` |
| fix-layout-shift | `.claude/skills/fix-layout-shift/` | CLS = Core Web Vital ที่กระทบ ranking | `/fix-layout-shift` |

---

## 3. กลุ่มประหยัดโทเคน (Token-saving)

| Skill | Path | ใช้เมื่อ | ตัวอย่าง |
|---|---|---|---|
| ponytail | `.claude/skills/ponytail/` (source: `ponytail-main/`) | โหมด lazy senior dev: diff เล็กสุดที่แก้ครบ, ตอบสั้น. ระดับ lite / full / ultra | `/ponytail full` แล้วค่อยสั่งงาน |
| ponytail-review | `.claude/skills/ponytail-review/` | Review change: logic, security, load, test, ทุกบรรทัดจำเป็นไหม | `/ponytail-review` หลังแก้เสร็จ |
| ponytail-audit | `.claude/skills/ponytail-audit/` | Audit ทั้ง repo (bug, security, slow path, โค้ดที่ควรลบ) | `/ponytail-audit` |
| ponytail-debt | `.claude/skills/ponytail-debt/` | รวม comment `shortcut:` เป็นบัญชีหนี้เทคนิค | `/ponytail-debt` |
| ponytail-help / ponytail-gain | `.claude/skills/ponytail-help/`, `ponytail-gain/` | คู่มือ / ตัวเลขที่ประหยัดได้ | `/ponytail-help` |
| caveman (global) | `~/.claude/skills/` (นอกโปรเจกต์) | ตอบแบบ caveman ประหยัดโทเคน: `/caveman`, `/ultracave`, `surgical-patch`, `verify-and-stop` | `/caveman` |

> ponytail = มาตรฐานโค้ด (diff เล็ก). caveman = สไตล์คำตอบ (สั้น). ใช้คู่กันได้.

---

## ⚡ Workflow แนะนำ (copy-paste)

**รีดีไซน์หน้า /about**
```
/design-taste-frontend redesign the /about page (src/app/about). Keep Thai copy, keep metadata/SEO intact.
/high-end-visual-design apply calm luxury finish to /about
/emil-design-eng polish details on /about
/fix-layout-shift check /about, CLS must be 0
```

**Audit SEO / AEO / GEO ทั้งเว็บ**
```
/seo-geo-aeo full audit of https://kimx-web.vercel.app
/claude-seo implement the top fixes from the audit in the Next.js code
```

---

## 🔧 Maintenance

```powershell
npx skills list                 # ดู skill ที่ติดตั้ง (อ่านจาก skills-lock.json)
npx skills update -p -y         # อัปเดต design-taste-frontend / high-end-visual-design / Emil skills
# seo-geo-aeo ติดตั้งด้วย git clone (ลบ .git แล้ว) → อัปเดตโดย clone ใหม่ทับ
```
