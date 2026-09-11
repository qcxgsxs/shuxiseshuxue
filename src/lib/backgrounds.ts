import bg0 from "@/assets/bg0.png.asset.json";
import bg1 from "@/assets/bg1.png.asset.json";
import bg2 from "@/assets/bg2.png.asset.json";
import bg3 from "@/assets/bg3.png.asset.json";
import bg4 from "@/assets/bg4.png.asset.json";
import bg5 from "@/assets/bg5.png.asset.json";
import bg6 from "@/assets/bg6.png.asset.json";
import bg7 from "@/assets/bg7.png.asset.json";

/** 每个菜单对应一张七彩星光实景照片作为背景 */
export const PAGE_BACKGROUNDS: { match: (path: string) => boolean; url: string }[] = [
  { match: (p) => p === "/", url: bg1.url },
  { match: (p) => p.startsWith("/learn"), url: bg5.url },
  { match: (p) => p.startsWith("/experiments"), url: bg3.url },
  { match: (p) => p.startsWith("/quiz"), url: bg6.url },
  { match: (p) => p.startsWith("/calculator"), url: bg4.url },
  { match: (p) => p.startsWith("/search"), url: bg2.url },
  { match: (p) => p.startsWith("/offline"), url: bg7.url },
];

export const FALLBACK_BACKGROUND = bg0.url;

export function backgroundFor(pathname: string) {
  return PAGE_BACKGROUNDS.find((b) => b.match(pathname))?.url ?? FALLBACK_BACKGROUND;
}
