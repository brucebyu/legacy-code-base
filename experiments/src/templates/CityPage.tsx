/** The city page of the new design (sample: world/canada/british-columbia/vancouver.html). */
import { href, page } from "../site/address.ts";
import type { CityContent, CitySection } from "../site/city.ts";
import { ChevronDownIcon, SearchIcon } from "./icons.tsx";
import { Layout, type PageCtx } from "./Layout.tsx";

export function CityPage({ ctx, content }: { ctx: PageCtx; content: CityContent }) {
  const to = (path: string, anchor?: string) => href(ctx.path, path, ctx.mode, anchor);
  const { country, state, city } = content;
  return (
    <Layout ctx={ctx} title={content.title} description={content.description} bodyClass="page-place page-city" current="world">
      <section class="opening opening--name">
        <div class="wrap">
          <h1 class="display opening__name">Vegan {city.name}</h1>
        </div>
      </section>
      <div class="wrap with-side">
        <details class="side" open data-side="">
          <summary class="side__toggle"><ChevronDownIcon /><span>{country.name}</span></summary>
          <div class="side__panel">
            <h2 class="side__heading"><a href={to(page.top("world"), "main-list")}>World</a></h2>
            <ul class="side__list"><li><a href={to(country.path)}><span>{country.name}</span><span class="side__count">{country.listings}</span></a></li></ul>
            <ul class="side__list"><li><a href={to(state.path)}><span>{state.name}</span><span class="side__count">{state.listings}</span></a>
              <ul class="side__sub"><li><a href={to(city.path)} aria-current="page"><span>{city.name}</span><span class="side__count">{city.listings}</span></a>
                <ul class="side__sub" data-toc="">
                  {content.sections.map((s) => (
                    <li><a href={`#${s.key}-h`}><span>{s.nav}</span><span class="side__count">{s.count}</span></a></li>
                  ))}
                </ul>
              </li></ul>
            </li></ul>
          </div>
        </details>
        <div class="with-side__main">
          <div class="list-filter">
            <label for="place-filter">Find a name or type</label>
            <span class="field"><SearchIcon size={20} /><input id="place-filter" type="search" name="place" data-filter="#places" data-filter-noun="place places" placeholder="Type a name, or bakeries, snacks…" autocomplete="off" /></span>
            <p class="list-filter__status" aria-live="polite" data-filter-status=""></p>
          </div>
          <div id="places">
            {content.sections.map((s) => <Section section={s} to={to} />)}
            <p class="empty" data-filter-empty="" hidden>Nothing in {city.name} matches that. Check the spelling, or <a href={to(page.top("search"))}>search the whole site</a> instead.</p>
          </div>
          <div class="notes"><p class="note">While we strive to provide accurate and up-to-date company, store and organization information, please be aware that this information may not be 100% accurate, and is subject to change. Please check the latest information on the official websites.</p></div>
        </div>
      </div>
    </Layout>
  );
}

function Section({ section, to }: { section: CitySection; to: (path: string) => string }) {
  const id = `${section.key}-h`;
  return (
    <section class="ct" data-filter-section="rows" aria-labelledby={id}>
      <h2 class="ct__title" id={id}>{section.title}</h2>
      {section.kind === "events"
        ? section.events.map((e) => (
            <div class="ct__row" data-filter-group="">
              <h3 class="ct__type ct__type--link" data-filter-item=""><a href={to(e.path)}>{e.name}{e.fullyVegan ? " Ⓥ" : ""}</a></h3>
              <p class="ct__info"><span>{e.month}</span><span>{e.duration}</span><span>{e.fee}</span><span>Since {e.since}</span></p>
            </div>
          ))
        : section.types.map((t) => (
            <div class="ct__row" data-filter-group="">
              <h3 class="ct__type">{t.type}</h3>
              <ul class="ct__names">{t.listings.map((l) => <li data-filter-item=""><a href={to(l.path)}>{l.name}</a></li>)}</ul>
            </div>
          ))}
    </section>
  );
}
