/** An article page, as the approved design's posts/*.html: photo header, "On this page", text, share, pager, related. */
import { raw } from "hono/html";
import { description, longDate, neighbours, related, type Article } from "../blog/article.ts";
import { POST_CATEGORIES } from "../blog/article.ts";
import { renderMarkdown } from "../blog/markdown.ts";
import type { SitePages } from "../blog/site-pages.ts";
import { asset, canonical, href, page } from "../site/address.ts";
import { Layout, type PageCtx } from "./Layout.tsx";

const Chevron = ({ dir }: { dir: "left" | "right" | "down" }) => (
  <svg class={`icon icon--chevron-${dir}`} width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d={dir === "left" ? "m15 5-7 7 7 7" : dir === "right" ? "m9 5 7 7-7 7" : "m6 9 6 6 6-6"} />
  </svg>
);

// The design's opening fade: hold it until the photo has loaded, at most 2.5 s. Our own fixed text.
const INTRO_SCRIPT = `(function () {
  var body = document.body, img = document.querySelector('.po__photo img');
  if (location.hash) { body.classList.remove('oa-intro'); return; }
  var go = function () { body.classList.remove('oa-intro--wait'); };
  if (img && !img.complete) { body.classList.add('oa-intro--wait'); img.addEventListener('load', go); img.addEventListener('error', go); setTimeout(go, 2500); }
  document.addEventListener('animationend', function (e) { if (e.animationName === 'oa-intro' && e.target.matches('.po ~ .wrap')) body.classList.remove('oa-intro'); });
})();`;

export interface ArticleProps {
  ctx: PageCtx;
  article: Article;
  articles: Article[];
  pages: SitePages;
  /** The local preview: show drafts and problems on the page instead of failing. */
  preview?: boolean;
}

/** The article's text as HTML, with what's wrong with it (broken links …). */
export function articleBody(props: Omit<ArticleProps, "articles" | "preview">) {
  const { ctx, article, pages } = props;
  return renderMarkdown(article.body, {
    sitePage: (link) => pages.find(link),
    href: (path) => href(ctx.path, path, ctx.mode),
    image: (file) => (/^https?:/.test(file) ? file : asset(ctx.path, `img/posts/${file}`, ctx.mode)),
    asset: (file) => asset(ctx.path, file, ctx.mode),
  });
}

export function ArticlePage(props: ArticleProps) {
  const { ctx, article: a, articles, preview } = props;
  const body = articleBody(props);
  const img = (size: string) => asset(ctx.path, `img/posts/${a.image}-${size}.webp`, ctx.mode);
  const link = (slug: string) => href(ctx.path, page.post(slug), ctx.mode);
  const url = encodeURIComponent(canonical(ctx.path));
  const { previous, next } = neighbours(articles, a.slug);
  const more = related(articles, a);
  const plain = body.html.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/g, " ");

  return (
    <Layout ctx={ctx} title={a.title} description={description(a, plain)} bodyClass="page-article oa-no-line oa-intro" current="posts">
      <article>
        {preview && (a.status === "draft" || body.problems.length > 0) && (
          <div class="wrap" role="status" style="background:#fff4d6;border:1px solid #e0b84c;padding:12px 16px;margin-top:16px">
            {a.status === "draft" && <p><strong>Draft:</strong> shown in the preview only; the build leaves it out until <code>status: published</code>.</p>}
            {body.problems.length > 0 && (
              <>
                <p><strong>To fix before publishing:</strong></p>
                <ul>{body.problems.map((p) => <li>{p}</li>)}</ul>
              </>
            )}
          </div>
        )}
        <header class={`wrap po po--${a.imageShape}`} style={a.imagePosition ? `--po-pos: ${a.imagePosition}` : undefined}>
          <div class="po__text">
            <h1 class="po__title" id="page-title">{a.title}</h1>
            <p class="meta article-head__meta"><span>by Yuveganlife, <time datetime={a.date}>{longDate(a.date)}</time></span></p>
          </div>
          {a.image && (
            <figure class="po__photo">
              <img src={img("1600")} srcset={`${img("900")} 900w, ${img("1600")} 1200w`} sizes="(min-width: 900px) 1200px, 240vw" alt={a.imageAlt ?? ""} loading="eager" decoding="async" fetchpriority="high" />
              {a.imageCredit && <figcaption class="po__credit">{a.imageCredit}</figcaption>}
            </figure>
          )}
          <script dangerouslySetInnerHTML={{ __html: INTRO_SCRIPT }}></script>
        </header>
        <div class="wrap with-side">
          {body.toc.length > 1 && (
            <details class="side" open data-side>
              <summary class="side__toggle"><Chevron dir="down" /><span>On this page</span></summary>
              <div class="side__panel">
                <h2 class="side__heading">On this page</h2>
                <ol class="side__list side__list--toc" data-toc>{body.toc.map((t) => <li><a href={`#${t.id}`}><span>{t.text}</span></a></li>)}</ol>
              </div>
            </details>
          )}
          <div class="with-side__main">
            {/* Escaped by renderMarkdown; only HTML blocks written by the article's author pass through. */}
            <div class="prose">{raw(body.html)}</div>
            <div class="share">
              <h2 class="share__title">Share this article</h2>
              <ul class="share__list">
                <li><button class="btn btn--quiet" type="button" data-copy={canonical(ctx.path)}><span>Copy link</span></button></li>
                <li><a class="btn btn--quiet" href={`mailto:?subject=${encodeURIComponent(a.title)}&body=${url}`}>Email</a></li>
                <li><a class="btn btn--quiet" href={`https://www.facebook.com/sharer/sharer.php?u=${url}`} target="_blank" rel="noopener">Facebook<span class="sr-only"> (opens in a new tab)</span></a></li>
                <li><a class="btn btn--quiet" href={`https://twitter.com/intent/tweet?url=${url}&text=${encodeURIComponent(a.title)}`} target="_blank" rel="noopener">X<span class="sr-only"> (opens in a new tab)</span></a></li>
                <li><a class="btn btn--quiet" href={`https://www.linkedin.com/sharing/share-offsite/?url=${url}`} target="_blank" rel="noopener">LinkedIn<span class="sr-only"> (opens in a new tab)</span></a></li>
              </ul>
            </div>
            {(previous || next) && (
              <nav class="pager" aria-label="More articles">
                {previous && <a class="pager__link" href={link(previous.slug)}><Chevron dir="left" /><span><span class="pager__label">Previous article</span><span class="pager__title">{previous.title}</span></span></a>}
                {next && <a class="pager__link pager__link--next" href={link(next.slug)}><span><span class="pager__label">Next article</span><span class="pager__title">{next.title}</span></span><Chevron dir="right" /></a>}
              </nav>
            )}
          </div>
        </div>
      </article>
      {more.length > 0 && (
        <section class="section section--tint related" aria-labelledby="related-title">
          <div class="wrap">
            <h2 id="related-title">Related articles</h2>
            <div class="cards cards--3">
              {more.map((r) => (
                <article class="card" data-cat={r.category}>
                  {r.image && <a class="card__img-link" href={link(r.slug)} tabindex={-1} aria-hidden="true"><img class="card__img" src={asset(ctx.path, `img/posts/${r.image}-s.webp`, ctx.mode)} alt="" loading="lazy" decoding="async" /></a>}
                  <div class="card__body">
                    <h3 class="card__title"><a href={link(r.slug)}>{r.title}</a></h3>
                    <p class="meta"><span class="chip chip--type">{POST_CATEGORIES.find((c) => c.page === r.category)?.name}</span><span class="meta__item"><time datetime={r.date}>{longDate(r.date)}</time></span></p>
                  </div>
                </article>
              ))}
            </div>
            <a class="more-link" href={href(ctx.path, page.top("posts"), ctx.mode)}>All articles</a>
          </div>
        </section>
      )}
    </Layout>
  );
}
