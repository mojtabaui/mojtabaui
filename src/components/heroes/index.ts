import type { JSX } from "react";
import type { Lang } from "@/lib/i18n";
import HeroHands from "@/components/HeroHands";
import HeroCanvas from "./HeroCanvas";
import HeroEditorial from "./HeroEditorial";
import HeroPath from "./HeroPath";
import HeroDark from "./HeroDark";
import HeroEclipse from "./HeroEclipse";
import HeroGallery from "./HeroGallery";
import HeroReview from "./HeroReview";
import HeroSwiss from "./HeroSwiss";
import HeroWall from "./HeroWall";
import HeroStage from "./HeroStage";
import HeroPoster from "./HeroPoster";
import HeroCompare from "./HeroCompare";

export type HeroEntry = {
  name: string;
  /** badge: متنِ موقتِ قرصِ بالای تیتر (مثلاً کمپین)؛ هیرویی که قرص نداره نادیده‌اش می‌گیره */
  Component: (props: { lang: Lang; badge?: { text: string; href: string } }) => JSX.Element | Promise<JSX.Element>;
  /** سکشن ROBOTYPE درست زیر همین هیرو بیاد (قبل از نوار آمار): section سکشن کامل، panel کارتی که روی هیرو بالا میاد */
  robotypeNext?: "section" | "panel";
};

export const HEROES: Record<string, HeroEntry> = {
  stage: { name: "Stage · تیره", Component: HeroStage },
  poster: { name: "Poster · روشن", Component: HeroPoster },
  compare: { name: "Compare · روشن", Component: HeroCompare },
  gallery: { name: "Gallery · روشن", Component: HeroGallery },
  review: { name: "Review · تیره", Component: HeroReview },
  swiss: { name: "Swiss · روشن", Component: HeroSwiss },
  wall: { name: "Wall · روشن", Component: HeroWall, robotypeNext: "section" },
  eclipse: { name: "Eclipse", Component: HeroEclipse, robotypeNext: "panel" },
  canvas: { name: "Canvas", Component: HeroCanvas },
  editorial: { name: "Editorial", Component: HeroEditorial },
  path: { name: "Path", Component: HeroPath },
  dark: { name: "Dark", Component: HeroDark },
  hands: { name: "Hands", Component: HeroHands },
};
