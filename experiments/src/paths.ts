/** Folders the trial reads from: the approved new design sits next to this folder. */
import { fileURLToPath } from "node:url";

export const DESIGN_DIR = fileURLToPath(
  new URL("../../legacy-static-web-site-redesign/simplified new mockup design/", import.meta.url),
);
export const DESIGN_ASSETS_DIR = DESIGN_DIR + "assets/";
export const VANCOUVER_SAMPLE = DESIGN_DIR + "world/canada/british-columbia/vancouver.html";
export const OUT_DIR = fileURLToPath(new URL("../dist/", import.meta.url));

/** The articles: one Markdown file each, named by page name. */
export const POSTS_DIR = fileURLToPath(new URL("../content/posts/", import.meta.url));
/** Article photos: the design's, then new ones next to the articles. */
export const POST_IMAGE_DIRS = [DESIGN_ASSETS_DIR + "img/posts/", fileURLToPath(new URL("../content/posts/images/", import.meta.url))];
/** The local content database (cd database-migrations && npm run migrate): page names for article links. */
export const CONTENT_DB = fileURLToPath(new URL("../database-migrations/out/yuveganlife-content.sqlite", import.meta.url));
