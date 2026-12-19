import { Kanit, Noto_Sans_Thai } from "next/font/google";

// Editorial fonts are only needed on news article pages — load them here, not site-wide.
const newsHeadingFont = Kanit({
  subsets: ["thai", "latin"],
  weight: ["600", "700", "800"],
  variable: "--font-news-heading",
  display: "swap",
});

const newsBodyFont = Noto_Sans_Thai({
  subsets: ["thai", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-news-body",
  display: "swap",
});

export default function NewsArticleLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${newsHeadingFont.variable} ${newsBodyFont.variable} contents`}>{children}</div>;
}
