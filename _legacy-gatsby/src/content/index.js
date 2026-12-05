import { pl } from "./pl";
import { en } from "./en";

export { SITE } from "./site";
export { pl, en };

export function getContent(locale) {
  return locale === "en" ? en : pl;
}
