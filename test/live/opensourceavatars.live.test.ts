import { describe, expect, it } from "vitest";
import { createHttpClient } from "../../src/core/http.js";
import { opensourceavatars } from "../../src/providers/opensourceavatars.js";

const ctx = { fetch: createHttpClient() };

describe.runIf(process.env.LIVE)("opensourceavatars (live)", () => {
  it("searches the catalogue and lists a downloadable VRM", async () => {
    const r = await opensourceavatars.search({ query: "", limit: 3 }, ctx);
    expect(r.assets.length).toBeGreaterThan(0);
    expect(r.assets[0]).toMatchObject({ provider: "opensourceavatars", license: { name: "CC0" } });

    const d = await opensourceavatars.getAsset!(r.assets[0]!.nativeId, ctx);
    expect(d?.files.length).toBeGreaterThan(0);
    const res = await ctx.fetch.raw(d!.files[0]!.url, { method: "HEAD", headers: { accept: "*/*" } });
    expect(res.status).toBe(200);
    expect(res.headers.get("content-type")).toMatch(/octet-stream|model|gltf/);
  });

  it("counts the catalogue", async () => {
    const c = await opensourceavatars.census!(ctx);
    expect(c.total).toBeGreaterThan(0);
  });
});
