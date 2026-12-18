/** The parts every page shares: head, header, footer. Written once, like fragments.html in the Jmix build. */
import type { Child } from "hono/jsx";
import { asset, canonical, href, page, type Mode, type TopPage } from "../site/address.ts";
import type { SiteData } from "../data/source.ts";
import {
  CloseIcon, FacebookIcon, InstagramIcon, LinkedInIcon, MailIcon, MenuIcon, PinterestIcon, SearchIcon,
} from "./icons.tsx";

/** What every template passes down: which page this is, and how links are written. */
export interface PageCtx {
  path: string;
  mode: Mode;
  site: SiteData;
}

const ORG_JSON_LD = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Yuveganlife",
  description: "Vegan Products Directory and Vegan Resources Hub",
  url: "https://yuveganlife.com/",
  logo: "https://yuveganlife.com/images/yuveganlife.png",
});

export function Layout(props: {
  ctx: PageCtx;
  title: string;
  description: string;
  bodyClass: string;
  current?: TopPage;
  children: Child;
}) {
  const { ctx } = props;
  const fullTitle = `${props.title} | Yuveganlife`;
  const a = (file: string) => asset(ctx.path, file, ctx.mode);
  return (
    <html lang="en" class="no-js">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>{fullTitle}</title>
        <meta name="description" content={props.description} />
        <link rel="canonical" href={canonical(ctx.path)} />
        <meta property="og:site_name" content="Yuveganlife" />
        <meta property="og:locale" content="en_US" />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={fullTitle} />
        <meta property="og:description" content={props.description} />
        <meta property="og:url" content={canonical(ctx.path)} />
        <meta property="og:image" content="https://yuveganlife.com/images/world.jpg" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="theme-color" content="#FAF9F6" />
        <link rel="icon" href={a("img/brand/favicon-32x32.png")} sizes="32x32" />
        <link rel="apple-touch-icon" href={a("img/brand/apple-touch-icon.png")} />
        <link rel="preload" href={a("fonts/archivo-normal-latin.woff2")} as="font" type="font/woff2" crossorigin="" />
        <link rel="stylesheet" href={a("css/site.css")} />
        {/* Our own fixed text, so it goes in unescaped on purpose. Outside text never uses this. */}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: ORG_JSON_LD }}></script>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.replace('no-js','js')" }}></script>
      </head>
      <body class={props.bodyClass}>
        <a class="skip-link" href="#main">Skip to content</a>
        <Header ctx={ctx} current={props.current} />
        <main id="main" tabindex={-1}>{props.children}</main>
        <Footer ctx={ctx} />
        <script src={a("js/site.js")} defer></script>
      </body>
    </html>
  );
}

function Header({ ctx, current }: { ctx: PageCtx; current?: TopPage }) {
  const to = (p: TopPage) => href(ctx.path, page.top(p), ctx.mode);
  const n = (v: number) => v.toLocaleString("en-US");
  const navItem = (p: TopPage, label: string) => (
    <li><a href={to(p)} aria-current={current === p ? "page" : undefined}>{label}</a></li>
  );
  const { directory } = ctx.site;
  return (
    <header class="site-header">
      <div class="site-header__inner">
        <a class="brand" href={href(ctx.path, page.home(), ctx.mode)}><img class="brand__mark" src={asset(ctx.path, "img/brand/tree-aubergine.svg", ctx.mode)} width="151" height="178" alt="" /><span class="brand__name">yuveganlife</span><span class="sr-only">, home</span></a>
        <nav class="site-nav" id="site-nav" aria-label="Main">
          <ul>
            <li class="has-sub">
              <button class="sub-toggle" type="button" aria-expanded="false" aria-controls="dir-menu">Directory</button>
              <ul class="sub-nav" id="dir-menu">
                <li><a href={to("food")}>Food <span class="sub-nav__n">{n(directory.food)}</span></a></li>
                <li><a href={to("lifestyle")}>Lifestyle <span class="sub-nav__n">{n(directory.lifestyle)}</span></a></li>
                <li><a href={to("services")}>Services <span class="sub-nav__n">{n(directory.services)}</span></a></li>
              </ul>
            </li>
            {navItem("world", "World")}
            {navItem("posts", "Articles")}
            {navItem("resources", "Resources")}
            {navItem("about", "About")}
          </ul>
        </nav>
        <a class="header-search" href={to("search")}><SearchIcon size={22} /><span class="header-search__label">Search</span></a>
        <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav"><MenuIcon /><CloseIcon /><span class="sr-only">Menu</span></button>
      </div>
    </header>
  );
}

function Footer({ ctx }: { ctx: PageCtx }) {
  const to = (p: TopPage) => href(ctx.path, page.top(p), ctx.mode);
  const external = (url: string, icon: Child, label: string) => (
    <li><a href={url} rel="noopener" target="_blank">{icon}{label}<span class="sr-only"> (opens in a new tab)</span></a></li>
  );
  return (
    <footer class="site-footer">
      <div class="wrap site-footer__grid">
        <div>
          <a class="site-footer__home" href={href(ctx.path, page.home(), ctx.mode)} aria-label="Yuveganlife home"><img src={asset(ctx.path, "img/brand/tree-mist.svg", ctx.mode)} width="151" height="178" alt="" class="site-footer__mark" />
            <p class="site-footer__name">yuveganlife</p></a>
          <p class="site-footer__tagline">compassion lights the peace</p>
          <p class="site-footer__made">Made in British Columbia since 2023.</p>
          <a class="site-footer__news" href="https://yuveganlife.substack.com/about" rel="noopener" target="_blank"><MailIcon />Subscribe to our newsletter<span class="sr-only"> (opens in a new tab)</span></a>
        </div>
        <nav class="site-footer__nav" aria-label="Footer">
          <div><h2>Explore</h2><ul><li><a href={to("food")}>Food</a></li><li><a href={to("lifestyle")}>Lifestyle</a></li><li><a href={to("services")}>Services</a></li><li><a href={to("world")}>World</a></li><li><a href={to("search")}>Search</a></li></ul></div>
          <div><h2>Read</h2><ul><li><a href={to("posts")}>Articles</a></li><li><a href={to("resources")}>Resources</a></li></ul></div>
          <div><h2>About</h2><ul><li><a href={to("about")}>About Yuveganlife</a></li><li><a href={href(ctx.path, page.post("criteria-for-listing-vegan-products-on-yuveganlife"), ctx.mode)}>How we list products</a></li><li><a href={to("disclaimer")}>Disclaimer</a></li><li><a href="mailto:info@yuveganlife.com">info@yuveganlife.com</a></li></ul></div>
          <div><h2>Follow</h2><ul>
            {external("https://www.facebook.com/yuveganlife", <FacebookIcon />, "Facebook")}
            {external("https://www.instagram.com/yuveganlife/", <InstagramIcon />, "Instagram")}
            {external("https://www.linkedin.com/company/yuveganlife/", <LinkedInIcon />, "LinkedIn")}
            {external("https://www.pinterest.ca/yuveganlife/", <PinterestIcon />, "Pinterest")}
          </ul></div>
        </nav>
      </div>
      <div class="wrap site-footer__notes">
        <p>© Copyright 2026 Yuveganlife.com. All articles and photos by Yuveganlife, except where noted.</p>
      </div>
    </footer>
  );
}
