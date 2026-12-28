---
title: Free moss textures (PBR)
description: Free seamless moss PBR textures and materials, from pure moss carpets to mossy rock, brick and ground, with colour, normal and roughness maps, mostly CC0.
hub: textures
search:
  q: moss
  types: [material, texture]
  free: true
  exclude: ["Free texture resource pack", "8 Seamless Procedural Textures", "Wooden Roof Tiles 09", "Coast Sand Rocks", "Stone Path 006", "Roof Tiles Stone 001"]
aliases: [moss texture, mossy ground texture, moss pbr, mossy wall texture]
related: [free-grass-textures, free-stone-textures, free-forest-hdris, free-bark-textures, free-brick-textures]
faq:
  - q: Should I use a pure moss material or a mossy surface?
    a: Use a pure moss material for rocks, logs and forest floors where moss covers everything. Use a mossy brick, stone or roof material when the surface underneath should stay readable, such as an old wall or a path.
  - q: How do I make moss look soft in a render?
    a: Moss scatters light, so it needs high roughness and a little subsurface scattering or sheen if your renderer has it. Keep the normal map strength moderate, and add height or displacement for clumps that catch shadows.
  - q: Can I use these textures in a commercial game?
    a: Most results are CC0 and need no credit, but licences differ by source. Check the licence shown on each card before you ship, and keep a note of any asset that needs attribution.
addedAt: 2026-12-28
addedBy: agent
---

Moss turns a clean surface into an old one. It softens rock faces, covers the north side of tree trunks, creeps over garden walls and roof tiles, and carpets forest floors. A moss material is usually a photographed or scanned patch of living moss, turned into tileable colour, normal and roughness maps. Some pages of results are mossy versions of another surface, such as brick, concrete or rock, with moss already blended in.

The materials here come from several free texture sites searched at once, refreshed automatically. Each card shows its source and licence, and most are CC0.

## Choosing a moss material

- **Pure moss or mossy surface:** pure moss is best for ground and rocks you model yourself. A mossy wall or roof saves you the blending work when the base surface is part of the look.
- **Height data:** moss is lumpy, so a displacement or height map gives the best result up close. For distant or low-end scenes, colour, normal and roughness at 1K or 2K are enough.
- **Colour:** fresh moss is saturated green. Dry or dead moss is brown and yellow. Check the preview before you download, and shift hue in your engine if you need a different season.
- **Blending:** in Blender, Unity, Unreal or Godot, mask moss onto rock or masonry with a vertex paint or noise mask, so the moss gathers in crevices and on top surfaces instead of covering everything evenly.
