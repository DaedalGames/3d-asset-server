import { describe, expect, it } from "vitest";
import { opensourceavatars } from "../../src/providers/opensourceavatars.js";
import { fixtureCtx } from "../helpers.js";

const routes: [string, string][] = [["data/avatars.json", "opensourceavatars/avatars.json"]];
const DEVIL = "27ccb24c-1fa1-4931-afed-e182b062c950";

describe("opensourceavatars", () => {
  it("filters the cached catalogue locally", async () => {
    const ctx = fixtureCtx(routes);
    const r = await opensourceavatars.search({ query: "devil", limit: 5 }, ctx);
    expect(r.assets.map((a) => a.id)).toEqual([`opensourceavatars:${DEVIL}`]);
    expect(r.total).toBe(1);
    expect(r.assets[0]).toMatchObject({
      type: "model",
      url: `https://opensourceavatars.com/en/avatars/${DEVIL}`,
      license: { name: "CC0" },
      price: { free: true },
      downloadable: true,
      rigged: true,
      formats: ["vrm", "fbx"],
    });
    expect(r.assets[0]!.tags).toContain("100avatars-r1");
    expect(ctx.fetch.requests).toHaveLength(1);
  });

  it("skips unrelated types without a request", async () => {
    const ctx = fixtureCtx(routes);
    expect((await opensourceavatars.search({ query: "x", types: ["hdri"], limit: 5 }, ctx)).assets).toEqual([]);
    expect(ctx.fetch.requests).toEqual([]);
  });

  it("paginates browse results", async () => {
    const all = await opensourceavatars.search({ query: "", limit: 100 }, fixtureCtx(routes));
    expect(all.total).toBe(13);
    const page = await opensourceavatars.search({ query: "", limit: 3, offset: 2 }, fixtureCtx(routes));
    expect(page.assets.map((a) => a.id)).toEqual(all.assets.slice(2, 5).map((a) => a.id));
  });

  it("returns the vrm and alternate files", async () => {
    const d = await opensourceavatars.getAsset!(DEVIL, fixtureCtx(routes));
    expect(d?.files.map((f) => f.filename)).toEqual([
      "031_Devil.vrm",
      "031_Devil.fbx",
      "031_Devil_Voxel.vrm",
      "031_Devil_Voxel.fbx",
    ]);
    expect(d?.files[0]).toMatchObject({ format: "vrm", url: "https://arweave.net/raw/gfVzs1oH_aPaHVxpQK86HT_rqzyrFPOUKUrDJ30yprs" });
    expect(d?.files.every((f) => f.url.startsWith("https://arweave.net/raw/"))).toBe(true);
    expect(d?.thumbnailUrl).toMatch(/^https:\/\/arweave\.net\/raw\//);
    expect(d?.files.map((f) => f.format)).toEqual(["vrm", "fbx", "vrm", "fbx"]);
  });

  it("returns only the vrm for avatars without alternates and null for unknown ids", async () => {
    const d = await opensourceavatars.getAsset!("fcd73da7-6c89-46fe-8467-3eb4873248fa", fixtureCtx(routes));
    expect(d?.files.map((f) => f.filename)).toEqual(["283_CoolTiger.vrm"]);
    expect(d?.formats).toEqual(["vrm"]);
    expect(await opensourceavatars.getAsset!("nope", fixtureCtx(routes))).toBeNull();
  });

  it("counts the catalogue", async () => {
    const c = await opensourceavatars.census!(fixtureCtx(routes));
    expect(c).toMatchObject({ total: 13, free: 13, byType: { model: 13 } });
  });
});
