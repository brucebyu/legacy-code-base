/**
 * CompanyEdit's page reading: fetch a company's home page and take its title and social links.
 * Only public http(s) addresses; at most 20 seconds and 2 MB, as AppUtils.getWebPageContent allowed.
 */
import { parsePageInfo } from "../shared/rules.ts";
import { ApiError } from "./errors.ts";

export type Fetcher = (url: string, init: RequestInit) => Promise<Response>;

const PRIVATE_HOST = /^(localhost|.*\.local|.*\.internal|0\.0\.0\.0|127\.\d+\.\d+\.\d+|10\.\d+\.\d+\.\d+|192\.168\.\d+\.\d+|172\.(1[6-9]|2\d|3[01])\.\d+\.\d+|169\.254\.\d+\.\d+|\[.*\])$/i;
const MAX_BYTES = 2_000_000;

export async function pageInfo(url: unknown, fetcher: Fetcher): Promise<{ title: string; socials: string[] }> {
  if (typeof url !== "string") throw new ApiError(400, "Expected a url");
  let u: URL;
  try {
    u = new URL(url);
  } catch {
    throw new ApiError(400, "Not a web address");
  }
  if (!/^https?:$/.test(u.protocol) || PRIVATE_HOST.test(u.hostname)) throw new ApiError(400, "Only public http and https addresses");

  let res: Response;
  try {
    res = await fetcher(u.href, { redirect: "follow", signal: AbortSignal.timeout(20_000), headers: { "User-Agent": "Mozilla/5.0 (compatible; yuveganlife-admin)" } });
  } catch {
    throw new ApiError(502, "Couldn't reach that page");
  }
  if (!res.ok) throw new ApiError(502, `That page answered ${res.status}`);
  const html = (await res.text()).slice(0, MAX_BYTES);
  return parsePageInfo(html, res.url || u.href);
}
