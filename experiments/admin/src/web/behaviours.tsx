/**
 * The Jmix controllers' form logic (CompanyEdit, StoreCarryProductEdit …), one component each.
 * They render nothing: they watch fields and fill others, as the Jmix value-change listeners did.
 */
import { useEffect, useRef } from "react";
import { useFormContext } from "react-hook-form";
import { useDataProvider, useNotify } from "react-admin";
import { isSocialUrl, notesForNotesUrl, sellUrlDomain, statusForClosedYear } from "../shared/rules.ts";
import type { Behaviour, Resource } from "../shared/schema.ts";
import { call } from "./dataProvider.ts";
import { useOnChange, type Mode } from "./inputs.tsx";

const set = (setValue: ReturnType<typeof useFormContext>["setValue"], name: string, v: unknown) => setValue(name, v, { shouldDirty: true, shouldValidate: true });

/** Waits until typing stops before acting on a value. */
function useDebounced() {
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (fn: () => void, ms = 700) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(fn, ms);
  };
}

/** CompanyEdit.onClosedYearFieldValueChange */
function ClosedYearStatus() {
  const { setValue, getValues } = useFormContext();
  useOnChange("closed_year", (v) => {
    const status = statusForClosedYear(String(v ?? ""), String(getValues("start_date") ?? ""));
    if (status !== undefined) set(setValue, "company_status", status);
  });
  return null;
}

/** CompanyEdit.onCompanyUrlFieldValueChange: a new company's home page gives its name and social links. */
function PageInfoFromUrl() {
  const { setValue, getValues } = useFormContext();
  const notify = useNotify();
  const later = useDebounced();
  useOnChange("company_url", (v) => {
    const url = String(v ?? "").trim();
    if (url.length <= 8 || isSocialUrl(url) || String(getValues("company_name") ?? "").trim() !== "") return;
    later(async () => {
      try {
        const info = (await call("POST", "tools/page-info", { url })) as { title: string; socials: string[] };
        if (info.title && String(getValues("company_name") ?? "").trim() === "") set(setValue, "company_name", info.title);
        info.socials.forEach((s, i) => set(setValue, `company_social${i + 1}`, s));
        if (info.socials.length === 0) {
          const notes = String(getValues("notes") ?? "");
          set(setValue, "notes", notes === "" || notes === "no" ? "no crawl;" : `no crawl; ${notes}`);
        }
        notify(`Read ${url}: ${info.title ? "name" : "no name"}, ${info.socials.length} social links`, { type: "info" });
      } catch (e) {
        notify(`Couldn't read that page: ${(e as Error).message}`, { type: "warning" });
      }
    });
  });
  return null;
}

/** CompanyProductTypeEdit and others: a notes URL with no notes gives the notes "Details". */
function NotesUrlDetails() {
  const { setValue, getValues } = useFormContext();
  useOnChange("notes_url", (v) => {
    const notes = notesForNotesUrl(v as string, getValues("notes") as string);
    if (notes) set(setValue, "notes", notes);
  });
  return null;
}

/** CompanyProductFeatureEdit: a feature's own sort order is copied when the sort order is empty. */
function FeatureSortOrder() {
  const { setValue, getValues } = useFormContext();
  const dataProvider = useDataProvider();
  useOnChange("product_feature_id", async (v) => {
    if (!v || (getValues("sort_order") !== null && getValues("sort_order") !== undefined && getValues("sort_order") !== "")) return;
    const { data } = await dataProvider.getOne("product_feature", { id: v as number });
    if (data.sort_order !== null && data.sort_order !== undefined) set(setValue, "sort_order", data.sort_order);
  });
  return null;
}

/** StoreCarryProductEdit.onStoreSellUrlFieldTextChange: the URL's domain finds the store and its short name. */
function SellUrlLookup() {
  const { setValue } = useFormContext();
  const dataProvider = useDataProvider();
  const notify = useNotify();
  const later = useDebounced();
  useOnChange("store_sell_url", (v) => {
    const url = String(v ?? "").trim();
    later(async () => {
      if (url === "") {
        for (const f of ["store_multi_url_and_short_name_id", "store_id", "store_sell_url_order"]) set(setValue, f, null);
        return;
      }
      const domain = sellUrlDomain(url);
      if (!domain) return notify(`Store sell url isn't a web address: ${url.slice(0, 150)}`, { type: "warning" });
      const { data } = await dataProvider.getList("store_multi_url_and_short_name", { filter: { url_domain: domain }, pagination: { page: 1, perPage: 1 }, sort: { field: "id", order: "ASC" } });
      const found = data[0];
      if (!found) return notify(`No store short name has the domain ${domain}: add it under Store multi url and short names first`, { type: "warning" });
      set(setValue, "store_multi_url_and_short_name_id", found.id);
      set(setValue, "store_sell_url_order", found.default_sort_order);
      set(setValue, "store_id", found.store_id);
    }, 400);
  });
  return null;
}

/** RelatedInfoUrl…Edit: a new link starts with the first page sub title and the first link type. */
function LinkDefaults({ r, mode }: { r: Resource; mode: Mode }) {
  const { setValue, getValues } = useFormContext();
  const dataProvider = useDataProvider();
  useEffect(() => {
    if (mode !== "create") return;
    const first = async (resource: string) =>
      (await dataProvider.getList(resource, { pagination: { page: 1, perPage: 1 }, sort: { field: "id", order: "ASC" }, filter: {} })).data[0]?.id;
    (async () => {
      if (!getValues("related_info_url_type_id")) set(setValue, "related_info_url_type_id", await first("related_info_url_type"));
      if (getValues("page_sub_title_id")) return;
      // For product type links, only when the type is a product type (ProdTypeUse.PRODUCT_TYPE)
      const typeId = getValues("belonged_product_type_id");
      if ("belonged_product_type_id" in r.fields) {
        if (!typeId) return;
        const type = await dataProvider.getOne("product_type", { id: typeId });
        if (type.data.prod_type_use !== 10) return;
      }
      set(setValue, "page_sub_title_id", await first("page_sub_title"));
    })().catch(() => undefined);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return null;
}

const BEHAVIOURS: Record<Behaviour, (p: { r: Resource; mode: Mode }) => null> = {
  closedYearStatus: ClosedYearStatus,
  pageInfoFromUrl: PageInfoFromUrl,
  notesUrlDetails: NotesUrlDetails,
  featureSortOrder: FeatureSortOrder,
  sellUrlLookup: SellUrlLookup,
  productGroupType: () => null, // the group type input itself (inputs.tsx)
  linkDefaults: LinkDefaults,
};

export function Behaviours({ r, mode }: { r: Resource; mode: Mode }) {
  return (
    <>
      {(r.behaviours ?? []).map((b) => {
        const B = BEHAVIOURS[b];
        return <B key={b} r={r} mode={mode} />;
      })}
    </>
  );
}
