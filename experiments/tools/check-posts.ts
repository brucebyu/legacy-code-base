/**
 * Check every article: header, links to site pages (against the local content database), photos.
 * Published articles with problems would stop the build; drafts only warn.
 *
 *   npm run check-posts
 */
import { checkAll } from "../src/blog/check.ts";
import { loadBlog, photoExists } from "../src/blog/content.ts";

const blog = loadBlog(false);
const { blocking, warnings } = checkAll(blog.articles, blog.problems, blog.pages, (f) => photoExists(f));
const published = blog.articles.filter((a) => a.status === "published").length;
console.log(`${blog.articles.length} articles (${published} published, ${blog.articles.length - published} drafts).`);
if (!blog.fromDatabase) console.log("Links to company, store and type pages weren't checked: no local content database (cd database-migrations && npm run migrate).");
for (const w of warnings) console.log(`warning: ${w}`);
for (const b of blocking) console.log(`PROBLEM: ${b}`);
console.log(blocking.length ? `${blocking.length} problem(s) to fix before building.` : "Ready to build.");
process.exit(blocking.length ? 1 : 0);
