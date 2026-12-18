/** Folders the trial reads from: the approved new design sits next to this folder. */
import { fileURLToPath } from "node:url";

export const DESIGN_DIR = fileURLToPath(
  new URL("../../legacy-static-web-site-redesign/simplified new mockup design/", import.meta.url),
);
export const DESIGN_ASSETS_DIR = DESIGN_DIR + "assets/";
export const VANCOUVER_SAMPLE = DESIGN_DIR + "world/canada/british-columbia/vancouver.html";
export const OUT_DIR = fileURLToPath(new URL("../dist/", import.meta.url));
