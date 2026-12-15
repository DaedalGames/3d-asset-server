---
title: Free carpet and rug textures (PBR)
description: Free seamless carpet and rug PBR textures with colour, normal and roughness maps, mostly CC0, from Poly Haven, ambientCG, TextureCan and more.
hub: textures
search:
  q: carpet
  types: [material, texture]
  free: true
  exclude: ["Grassy Carpet", "Moss Carpet"]
aliases: [carpet texture, rug texture, carpet pbr, persian rug texture]
related: [free-fabric-textures, free-wood-textures, free-furniture-3d-models, free-indoor-hdris]
faq:
  - q: Are carpet textures seamless?
    a: Most PBR carpet materials are tileable, so they can cover a whole floor. A rug with a pattern or border is usually a single image, so put it on a plane the size of the rug instead of tiling it.
  - q: Which maps make carpet look realistic?
    a: The normal map and a high roughness value do most of the work, because carpet fibres scatter light and rarely shine. Add an ambient occlusion map for depth between the fibres, and use displacement only for close-up renders.
addedAt: 2026-12-15
addedBy: agent
---

Carpet and rugs make interiors feel lived in: hotel corridors, offices, living rooms, cinemas and game levels with soft floors. A good carpet material has fine fibre detail in the normal map and a very rough surface, since carpet almost never reflects light like a polished floor.

This page gathers free carpet and rug materials from several texture sites at once, refreshed automatically. Each card shows its source and licence; many are CC0, while some creators on itch.io and OpenGameArt set their own terms, so check before shipping.

## Choosing carpet textures

- **Tiling carpet or a single rug.** Plain wool and office carpets tile across large floors. Patterned rugs, such as Persian designs, work best as one image on a plane.
- **Resolution.** 1K or 2K is enough for game floors; use 4K for close-up renders, because the fibre detail is fine.
- **Maps.** Look for colour, normal and roughness at least. Ambient occlusion and displacement add depth.
- **Scale.** Make the tile cover about 0.5 to 1 metre of floor, then add a little colour variation to hide repetition.

In Blender, Three.js, Godot, Unity or Unreal, assign the maps to a standard PBR material and set roughness high. Pair carpet with fabric, wood and furniture from the related collections.
