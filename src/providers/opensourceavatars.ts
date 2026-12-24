import type { Asset, AssetDetails, AssetFile, Provider, SearchQuery } from "../core/types.js";
import { LICENSES, filterLocal, makeAsset, paginate, wantsType } from "../core/util.js";
import { catalogueCensus } from "../core/census.js";

/**
 * Open Source Avatars — 300 free CC0 VRM avatars (the 100Avatars series by Polygonal Mind).
 *
 * The site (opensourceavatars.com) is backed by an open GitHub registry. Its whole catalogue of
 * CC0 avatars is one JSON document (`data/avatars.json`), fetched once per hour and filtered
 * locally. The registry's other collections are NFT sets on IPFS, some CC-BY; they are not
 * included, so everything returned here is CC0.
 *
 * Downloads: the `.vrm`/`.fbx` files are permanent Arweave objects, fetched with a plain GET
 * from `arweave.net/raw/<id>` (no login or Referer).
 */

const SITE = "https://opensourceavatars.com";
const DATA_URL = "https://raw.githubusercontent.com/ToxSam/open-source-avatars/main/data/avatars.json";
const CATALOGUE_TTL = 60 * 60_000;

interface OsaAvatar {
  id: string;
  name: string;
  description?: string;
  model_file_url: string;
  format?: string;
  is_public?: boolean;
  is_draft?: boolean;
  created_at?: string;
  thumbnail_url?: string;
  metadata?: {
    number?: string;
    series?: string;
    alternateModels?: Record<string, string>;
    ardriveFiles?: { models?: string[] };
  };
}

async function catalogue(ctx: Parameters<Provider["search"]>[1]): Promise<OsaAvatar[]> {
  const data = await ctx.fetch.json<OsaAvatar[]>(DATA_URL, { cacheTtlMs: CATALOGUE_TTL, signal: ctx.signal });
  if (!Array.isArray(data)) throw new Error("opensourceavatars: unexpected catalogue response");
  return data.filter((a) => a.id && a.name && a.model_file_url && a.is_public !== false && !a.is_draft);
}

/**
 * `arweave.net/<id>` redirects browsers to a gateway subdomain but answers our bot User-Agent
 * with a 302 that has no Location. `arweave.net/raw/<id>` serves the bytes directly.
 */
export function rawUrl(url: string | undefined): string | undefined {
  const m = url ? /^https:\/\/arweave\.net\/(?!raw\/)([\w-]{43})$/.exec(url) : null;
  return m ? `https://arweave.net/raw/${m[1]}` : url;
}

function pageUrl(a: OsaAvatar): string {
  return `${SITE}/en/avatars/${a.id}`;
}

function toAsset(a: OsaAvatar): Asset {
  const alt = Object.keys(a.metadata?.alternateModels ?? {});
  const formats = ["vrm", ...(alt.some((k) => k.endsWith("fbx")) ? ["fbx"] : [])];
  const series = a.metadata?.series;
  return makeAsset({
    provider: "opensourceavatars",
    nativeId: a.id,
    title: a.name,
    description: a.description,
    type: "model",
    tags: ["avatar", "vrm", "character", "humanoid", ...(alt.some((k) => k.startsWith("voxel")) ? ["voxel"] : []), ...(series ? [`100avatars-${series}`] : [])],
    categories: ["avatar"],
    url: pageUrl(a),
    thumbnailUrl: rawUrl(a.thumbnail_url),
    author: "Polygonal Mind",
    license: LICENSES.CC0,
    price: { free: true },
    formats,
    rigged: true,
    downloadable: true,
    createdAt: a.created_at,
  });
}

function fileNames(a: OsaAvatar): Record<string, string> {
  const models = a.metadata?.ardriveFiles?.models ?? [];
  const base = a.metadata?.number ? `${a.metadata.number}_${a.name}` : a.name;
  const pick = (ext: string, voxel: boolean) =>
    models.find((m) => m.toLowerCase().endsWith(`.${ext}`) && /voxel/i.test(m) === voxel) ??
    `${base}${voxel ? "_Voxel" : ""}.${ext}`;
  return {
    main: pick("vrm", false),
    fbx: pick("fbx", false),
    voxel_fbx: pick("fbx", true),
    voxel_vrm: pick("vrm", true),
  };
}

export function filesFor(a: OsaAvatar): AssetFile[] {
  const names = fileNames(a);
  const files: AssetFile[] = [
    { url: rawUrl(a.model_file_url)!, filename: names.main!, format: "vrm", group: "vrm" },
  ];
  const alt = a.metadata?.alternateModels ?? {};
  for (const key of ["fbx", "voxel_vrm", "voxel_fbx"]) {
    const url = rawUrl(alt[key]);
    if (!url) continue;
    const filename = names[key]!;
    files.push({ url, filename, format: filename.slice(filename.lastIndexOf(".") + 1).toLowerCase(), group: key.startsWith("voxel") ? "voxel" : "fbx" });
  }
  return files;
}

export const opensourceavatars: Provider = {
  id: "opensourceavatars",
  name: "Open Source Avatars",
  homepage: SITE,
  description: "300 free CC0 VRM avatar characters (100Avatars series), rigged humanoids with FBX and voxel variants.",
  assetTypes: ["model"],
  access: "api",
  pricing: "free",
  license: LICENSES.CC0,
  supportsDownload: true,

  census(ctx) {
    return catalogueCensus(this, ctx);
  },

  buildSearchUrl(_q: SearchQuery) {
    return `${SITE}/en/gallery`;
  },

  async search(q, ctx) {
    if (!wantsType(q, "model")) return { assets: [] };
    const all = await catalogue(ctx);
    const assets = filterLocal(all.map(toAsset), q);
    return { assets: paginate(assets, q), total: assets.length, searchUrl: this.buildSearchUrl(q) };
  },

  async getAsset(nativeId, ctx): Promise<AssetDetails | null> {
    const all = await catalogue(ctx);
    const a = all.find((x) => x.id === nativeId);
    if (!a) return null;
    return { ...toAsset(a), files: filesFor(a) };
  },
};
