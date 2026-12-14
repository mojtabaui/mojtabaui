import type { JSX } from "react";
import type { Lang } from "@/lib/i18n";
import HeroHands from "@/components/HeroHands";
import HeroCanvas from "./HeroCanvas";
import HeroEditorial from "./HeroEditorial";
import HeroPath from "./HeroPath";
import HeroDark from "./HeroDark";

export type HeroEntry = {
  name: string;
  Component: (props: { lang: Lang }) => JSX.Element | Promise<JSX.Element>;
};

export const HEROES: Record<string, HeroEntry> = {
  canvas: { name: "Canvas", Component: HeroCanvas },
  editorial: { name: "Editorial", Component: HeroEditorial },
  path: { name: "Path", Component: HeroPath },
  dark: { name: "Dark", Component: HeroDark },
  hands: { name: "Hands", Component: HeroHands },
};
