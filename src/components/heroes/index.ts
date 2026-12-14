import type { JSX } from "react";
import type { Lang } from "@/lib/i18n";
import HeroHands from "@/components/HeroHands";
import HeroCanvas from "./HeroCanvas";
import HeroEditorial from "./HeroEditorial";
import HeroPath from "./HeroPath";
import HeroDark from "./HeroDark";
import HeroEclipse from "./HeroEclipse";

export type HeroEntry = {
  name: string;
  Component: (props: { lang: Lang }) => JSX.Element | Promise<JSX.Element>;
  /** سکشن ROBOTYPE درست زیر همین هیرو بیاد (قبل از نوار آمار) */
  robotypeNext?: boolean;
};

export const HEROES: Record<string, HeroEntry> = {
  eclipse: { name: "Eclipse", Component: HeroEclipse, robotypeNext: true },
  canvas: { name: "Canvas", Component: HeroCanvas },
  editorial: { name: "Editorial", Component: HeroEditorial },
  path: { name: "Path", Component: HeroPath },
  dark: { name: "Dark", Component: HeroDark },
  hands: { name: "Hands", Component: HeroHands },
};
