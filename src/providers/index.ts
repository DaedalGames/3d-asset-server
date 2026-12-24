import type { Provider } from "../core/types.js";
import { ambientcg } from "./ambientcg.js";
import { blenderkit } from "./blenderkit.js";
import { cgbookcase } from "./cgbookcase.js";
import { cgtrader } from "./cgtrader.js";
import { freestylized } from "./freestylized.js";
import { gazebofuel } from "./gazebofuel.js";
import { grab3d } from "./grab3d.js";
import { hdrihub } from "./hdrihub.js";
import { hdrmaps } from "./hdrmaps.js";
import { itchio } from "./itchio.js";
import { kenney } from "./kenney.js";
import { lazytextures } from "./lazytextures.js";
import { fab, poliigon, turbosquid } from "./linked.js";
import { opengameart } from "./opengameart.js";
import { opensourceavatars } from "./opensourceavatars.js";
import { polyfork } from "./polyfork.js";
import { polyhaven } from "./polyhaven.js";
import { quaternius } from "./quaternius.js";
import { scenario } from "./scenario.js";
import { sharetextures } from "./sharetextures.js";
import { sketchfab } from "./sketchfab.js";
import { texturecan } from "./texturecan.js";
import { texturescom } from "./texturescom.js";
import { threedassets } from "./threedassets.js";
import { threedtexel } from "./threedtexel.js";
import { threedtextures } from "./threedtextures.js";
import { wikimediacommons } from "./wikimediacommons.js";

/** Every built-in provider, in the order results are reported. */
export const allProviders: Provider[] = [
  polyhaven,
  ambientcg,
  cgbookcase,
  sharetextures,
  blenderkit,
  fab,
  kenney,
  poliigon,
  quaternius,
  polyfork,
  threedassets,
  grab3d,
  opensourceavatars,
  scenario,
  sketchfab,
  gazebofuel,
  threedtextures,
  freestylized,
  wikimediacommons,
  threedtexel,
  lazytextures,
  texturecan,
  opengameart,
  texturescom,
  hdrmaps,
  hdrihub,
  cgtrader,
  turbosquid,
  itchio,
];
