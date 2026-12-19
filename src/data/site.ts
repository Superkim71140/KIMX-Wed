import { PRICE } from "./pricing";

export const siteConfig = {
  siteUrl: "https://kimx-web.vercel.app",
  brandName: "KIMX Web",
  brandNameFull: "KIMX Web Agency",
  telephone: "092-837-1926",
  telephoneRaw: "tel:0928371926",
  email: "supergetfood@gmail.com",
  emailRaw: "mailto:supergetfood@gmail.com",
  lineId: "supergetfood",
  lineUrl: "https://line.me/ti/p/gAMv4FmBHr",
  facebookUrl: "https://www.facebook.com/profile.php?id=61588114826420&locale=th_TH",
  facebookName: "Kimxweb ออกแบบเว็บไซต์ธุรกิจ",
  serviceAreas: [
    "กรุงเทพฯ และปริมณฑล",
    "นนทบุรี",
    "ปทุมธานี",
    "สมุทรปราการ",
    "ออนไลน์ทั่วประเทศ"
  ],
  pricingMin: `฿${PRICE.onePage}`,
  pricingMax: `฿${PRICE.custom}`,
  businessHours: "Mo-Su 09:00-18:00"
};
