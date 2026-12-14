import type { Diagram } from "./kit";
import type { Specimen } from "./specimens/kit";
import { ACTION_DIAGRAMS } from "./diagrams/actions";
import { INPUTS_DIAGRAMS } from "./diagrams/inputs";
import { NAVIGATION_DIAGRAMS } from "./diagrams/navigation";
import { FEEDBACK_DIAGRAMS } from "./diagrams/feedback";
import { DISPLAY_DIAGRAMS } from "./diagrams/display";
import { ACTION_SPECIMENS } from "./specimens/actions";
import { INPUTS_SPECIMENS } from "./specimens/inputs";
import { NAVIGATION_SPECIMENS } from "./specimens/navigation";
import { FEEDBACK_SPECIMENS } from "./specimens/feedback";
import { DISPLAY_SPECIMENS } from "./specimens/display";

export const DIAGRAMS: Record<string, Diagram> = {
  ...ACTION_DIAGRAMS,
  ...INPUTS_DIAGRAMS,
  ...NAVIGATION_DIAGRAMS,
  ...FEEDBACK_DIAGRAMS,
  ...DISPLAY_DIAGRAMS,
};

export const SPECIMENS: Record<string, Specimen> = {
  ...ACTION_SPECIMENS,
  ...INPUTS_SPECIMENS,
  ...NAVIGATION_SPECIMENS,
  ...FEEDBACK_SPECIMENS,
  ...DISPLAY_SPECIMENS,
};
