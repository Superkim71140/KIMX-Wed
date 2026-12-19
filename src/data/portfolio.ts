export type PortfolioCategory =
  | "corporate"
  | "hire"
  | "bike"
  | "moving"
  | "seo";

export type PortfolioItem = {
  slug: string;
  title: string;
  clientName?: string;
  category: PortfolioCategory[];
  industry?: string;
  year?: string;
  description: string;
  image: string;
  alt: string;
  tags: string[];
  metrics: {
    label: string;
    value: string;
  }[];
  features: string[];
  services?: string[];
  techStack?: string[];
  liveUrl?: string;
  accent: string;
  badge?: string;
};

export const portfolioCategories = [
  { id: "all", label: "ทั้งหมด" },
  { id: "corporate", label: "เว็บธุรกิจ" },
  { id: "hire", label: "รถรับจ้าง" },
  { id: "bike", label: "มอเตอร์ไซค์ / บิ๊กไบค์" },
  { id: "moving", label: "ย้ายบ้าน / ย้ายของ" },
  { id: "seo", label: "SEO พร้อมใช้งาน" }
] as const;

export const portfolioItems: PortfolioItem[] = [
  {
    slug: "mj-express",
    title: "MJ-TH Express",
    clientName: "บริษัท เอ็มเจ-ทีเอช เอ็กซ์เพรส จำกัด",
    category: ["hire", "moving", "seo"],
    industry: "ขนส่งสินค้า & โลจิสติกส์",
    year: "2025",
    description: "ผู้เชี่ยวชาญบริการรถรับจ้าง ขนส่งสินค้าและกระจายสินค้าด่วนทั่วประเทศ ด้วยระบบจองคิวออนไลน์และระบบจัดสรรคิวงานอัจฉริยะ",
    image: "/images/portfolio/M&J.png",
    alt: "ตัวอย่างดีไซน์เว็บไซต์จริง MJ-TH Express ขนส่งสินค้า โดย KIMX Web",
    tags: ["รถรับจ้าง", "ย้ายบ้าน", "SEO พร้อมใช้งาน"],
    metrics: [
      { label: "ความเร็วเว็บ", value: "A+ Performance" },
      { label: "คะแนน SEO", value: "100/100" },
      { label: "ระบบเสริม", value: "จองคิวรถออนไลน์" }
    ],
    features: [
      "ระบบจองคิวรถขนส่งออนไลน์",
      "คำนวณราคาค่าส่งเบื้องต้น",
      "หน้าแผงควบคุมรถร่วมบริการ",
      "Technical SEO ความเร็ว A+"
    ],
    services: ["UI/UX Design", "Custom Frontend Dev", "On-Page SEO", "LINE Booking API"],
    techStack: ["Next.js", "Tailwind CSS", "TypeScript", "Vercel"],
    liveUrl: "https://www.mj-th-express.com/",
    accent: "from-blue-500 via-sky-500 to-indigo-600",
    badge: "รถรับจ้าง & ย้ายบ้าน"
  },
  {
    slug: "nm18",
    title: "N&M18 Transport",
    clientName: "บริษัท เอ็นแอนด์เอ็ม 18 ทรานสปอร์ต จำกัด",
    category: ["bike", "hire", "seo"],
    industry: "ขนส่งรถจักรยานยนต์ & บิ๊กไบค์",
    year: "2025",
    description: "บริการขนส่งสินค้าด้วยรถเทรลเลอร์ รถพ่วง ตู้คอนเทนเนอร์ และรถเฉพาะทางสำหรับขนส่งมอเตอร์ไซค์ / บิ๊กไบค์ ทั่วประเทศ",
    image: "/images/portfolio/N18M.png",
    alt: "ตัวอย่างดีไซน์เว็บไซต์จริง N&M18 Transport ขนส่งสินค้า โดย KIMX Web",
    tags: ["บิ๊กไบค์", "รถพ่วง", "ตู้คอนเทนเนอร์"],
    metrics: [
      { label: "ประเภท", value: "ขนส่งเฉพาะทาง" },
      { label: "สมัครงาน", value: "ระบบรับสมัครออนไลน์" },
      { label: "ความเร็ว", value: "LCP 0.8s" }
    ],
    features: [
      "ตารางเดินรถตู้คอนเทนเนอร์",
      "ระบบรับสมัครงานคนขับออนไลน์",
      "ระบบขอใบเสนอราคาด่วน",
      "รองรับทุกอุปกรณ์เคลื่อนที่"
    ],
    services: ["Web Development", "Recruitment Form Integration", "SEO Architecture"],
    techStack: ["React", "Next.js", "Tailwind CSS", "Vercel"],
    liveUrl: "https://www.nm18transport.com/",
    accent: "from-sky-500 via-blue-600 to-cyan-500",
    badge: "มอเตอร์ไซค์ / บิ๊กไบค์"
  },
  {
    slug: "wms",
    title: "WMS Transport",
    clientName: "บริษัท ดับบลิวเอ็มเอส ทรานสปอร์ต จำกัด",
    category: ["corporate", "hire", "seo"],
    industry: "ขนส่งสินค้าทางบก & ตู้คอนเทนเนอร์",
    year: "2025",
    description: "เว็บไซต์ธุรกิจบริการขนส่งรถบรรทุก 10 ล้อ รถพ่วง และรถเทรลเลอร์ระดับมืออาชีพ ดีไซน์พรีเมียม โครงสร้าง SEO ครบครัน",
    image: "/images/portfolio/WMS.png",
    alt: "ตัวอย่างดีไซน์เว็บไซต์จริง WMS Transport ขนส่งสินค้า โดย KIMX Web",
    tags: ["สิบล้อ", "รถพ่วง", "เว็บองค์กร"],
    metrics: [
      { label: "ดีไซน์", value: "High-Contrast" },
      { label: "ติดต่อ", value: "LINE API Link" },
      { label: "หลังบ้าน", value: "CMS อัปโหลดรูป" }
    ],
    features: [
      "แกลเลอรีผลงานขบวนรถสิบล้อ",
      "ระบบจองคิวแชทด่วน LINE",
      "ดีไซน์ High-Contrast พรีเมียม",
      "ระบบจัดการอัปโหลดภาพหลังบ้าน"
    ],
    services: ["UI/UX Design", "Custom Frontend Dev", "Content Management System"],
    techStack: ["NextJS App Router", "Tailwind v4", "Cloudinary"],
    liveUrl: "https://wms-transport.com/",
    accent: "from-blue-600 via-indigo-600 to-sky-500",
    badge: "เว็บธุรกิจขนส่ง"
  },
  {
    slug: "corporate-business-website",
    title: "Corporate Website สำหรับธุรกิจบริการ",
    clientName: "SME Service Group",
    category: ["corporate", "seo"],
    industry: "ธุรกิจบริการ & อุตสาหกรรม",
    year: "2025",
    description: "เว็บไซต์องค์กรดีไซน์พรีเมียมหรูหราสำหรับสร้างความน่าเชื่อถือ แนะนำข้อมูลบริษัท บริการ แกลเลอรีผลงาน และช่องทางติดต่อด่วนครบวงจร",
    image: "/assets/images/a1-corporate-website.png",
    alt: "ตัวอย่างผลงาน Corporate Website",
    tags: ["Corporate", "SEO-ready", "Responsive"],
    metrics: [
      { label: "ประเภท", value: "เว็บไซต์บริษัท" },
      { label: "ความเร็ว", value: "A+ Performance" },
      { label: "รองรับ", value: "มือถือ 100%" }
    ],
    features: [
      "หน้าเกี่ยวกับเรา & ข้อมูลติดต่อ",
      "รายการบริการ & แคตตาล็อก",
      "แกลเลอรีภาพผลงาน & ลูกค้า",
      "แบบฟอร์มขอใบเสนอราคาระบบ"
    ],
    services: ["UI/UX Design", "Custom Frontend Dev", "On-Page SEO"],
    techStack: ["Next.js", "Tailwind CSS", "TypeScript", "Vercel"],
    accent: "from-rose-400 via-pink-500 to-orange-400",
    badge: "เว็บธุรกิจบริการ"
  },
  {
    slug: "mpl-transport",
    title: "MPL Transport",
    clientName: "MPL Transport",
    category: ["hire", "moving", "seo"],
    industry: "ขนส่งมอเตอร์ไซค์ ย้ายบ้าน & ส่งสินค้า",
    year: "2026",
    description: "เว็บไซต์บริการรถกระบะรับจ้างขนส่งทั่วไทย ทั้งขนส่งมอเตอร์ไซค์ ย้ายบ้าน และส่งสินค้า เน้นปุ่มโทรและ LINE ที่กดได้ทันที พร้อมแกลเลอรีรีวิวงานจริงจากลูกค้า",
    image: "/images/portfolio/MPL_Transport_Website.webp",
    alt: "ผลงานออกแบบเว็บไซต์ MPL Transport บริการขนส่งและย้ายบ้านทั่วไทย โดย KIMX Web",
    tags: ["เว็บธุรกิจขนส่ง", "Local SEO", "Next.js"],
    metrics: [
      { label: "ประเภท", value: "เว็บรถรับจ้างขนส่ง" },
      { label: "รองรับ", value: "มือถือ 100%" },
      { label: "โครงสร้าง", value: "SEO-ready" }
    ],
    features: [
      "หน้าบริการแยกตามประเภทงานขนส่ง",
      "ปุ่มโทรและ LINE ติดต่อด่วนทุกหน้า",
      "แกลเลอรีรีวิวงานจริงจากลูกค้า",
      "โครงสร้าง SEO สำหรับคำค้นรถรับจ้าง"
    ],
    services: ["UI/UX Design", "Custom Frontend Dev", "On-Page SEO", "Local SEO"],
    techStack: ["Next.js", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://mpl-transport.com/",
    accent: "from-blue-600 via-sky-500 to-cyan-400",
    badge: "รถรับจ้าง & ขนส่ง"
  },
  {
    slug: "kpk789-transport",
    title: "KPK789 Transport",
    clientName: "KPK789 Transport",
    category: ["hire", "moving", "seo"],
    industry: "ย้ายบ้าน ย้ายคอนโด & ขนของ",
    year: "2026",
    description: "เว็บไซต์บริการย้ายบ้าน ย้ายคอนโด และย้ายหอพัก ด้วยรถกระบะตู้ทึบพร้อมทีมงาน ออกแบบให้ลูกค้าเห็นบริการ ผลงาน และกดขอราคาผ่าน LINE ได้ในไม่กี่วินาที",
    image: "/images/portfolio/KPK789_Transport_Website.webp",
    alt: "ผลงานออกแบบเว็บไซต์ KPK789 Transport บริการย้ายบ้านและขนของ โดย KIMX Web",
    tags: ["เว็บธุรกิจขนส่ง", "ย้ายบ้าน", "Local SEO"],
    metrics: [
      { label: "ประเภท", value: "เว็บบริการขนย้าย" },
      { label: "รองรับ", value: "มือถือ 100%" },
      { label: "ติดต่อ", value: "LINE & โทรด่วน" }
    ],
    features: [
      "หน้าแรกเน้นบริการย้ายบ้าน ย้ายคอนโด",
      "แกลเลอรีภาพงานขนย้ายจริง",
      "ปุ่มขอใบเสนอราคาผ่าน LINE",
      "โครงสร้าง SEO สำหรับคำค้นย้ายบ้าน"
    ],
    services: ["UI/UX Design", "Custom Frontend Dev", "On-Page SEO", "Local SEO"],
    techStack: ["Next.js", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://kpk789-transport.com/",
    accent: "from-violet-600 via-purple-500 to-orange-400",
    badge: "ย้ายบ้าน & ขนของ"
  },
  {
    slug: "blk99-transport",
    title: "BLK99 Transport",
    clientName: "BLK99 Transport",
    category: ["hire", "moving", "seo"],
    industry: "ขนส่งสินค้า ย้ายบ้าน & ส่งมอเตอร์ไซค์",
    year: "2026",
    description: "เว็บไซต์รถกระบะรับจ้างขนส่งสินค้า ย้ายบ้าน และส่งมอเตอร์ไซค์ทั่วไทย ให้บริการหลักในสมุทรสาครและกรุงเทพฯ พร้อมตารางราคาและหน้าพื้นที่ให้บริการสำหรับ Local SEO",
    image: "/images/portfolio/BLK99_Transport_Website.webp",
    alt: "ผลงานออกแบบเว็บไซต์ BLK99 Transport รถรับจ้างขนส่งสมุทรสาคร-กรุงเทพฯ โดย KIMX Web",
    tags: ["เว็บธุรกิจขนส่ง", "Local SEO", "Next.js"],
    metrics: [
      { label: "ประเภท", value: "เว็บรถรับจ้างขนส่ง" },
      { label: "พื้นที่", value: "สมุทรสาคร-กรุงเทพฯ" },
      { label: "โครงสร้าง", value: "SEO-ready" }
    ],
    features: [
      "หน้าบริการขนส่งสินค้า ย้ายบ้าน ส่งมอเตอร์ไซค์",
      "ตารางราคาอ่านง่ายบนมือถือ",
      "หน้าพื้นที่ให้บริการสำหรับ Local SEO",
      "ปุ่มโทรและ LINE ติดต่อด่วน"
    ],
    services: ["UI/UX Design", "Custom Frontend Dev", "On-Page SEO", "Local SEO"],
    techStack: ["Next.js", "Tailwind CSS", "TypeScript"],
    liveUrl: "https://www.blk99transport.com/",
    accent: "from-blue-700 via-blue-500 to-sky-400",
    badge: "รถรับจ้าง & ขนส่ง"
  }
];
