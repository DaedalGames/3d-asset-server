---
title: Free water textures (PBR)
description: Free water, wave and ripple PBR textures with colour, normal and roughness maps for oceans, pools and droplets, mostly CC0, from CGBookcase, 3DTextures.me.
hub: textures
search:
  q: water
  types: [material, texture]
  free: true
  exclude: ["Stain", "Weathered Pvc Tank", "Water Lily", "Unreal Logo", "Leaking", "Leaks", "Rocks With Water", "Seashore", "29 grounds"]
aliases: [water texture, ocean texture, water normal map, wave texture]
related: [free-sand-textures, free-stone-textures, free-dirt-textures, free-forest-hdris]
faq:
  - q: Can I use a water texture as a moving ocean?
    a: Not on its own. A still image gives the look of the surface, but moving water needs a shader that scrolls or blends the normal map over time. Use the normal map for ripples and set roughness low so the surface reflects the sky.
  - q: Which maps matter most for water?
    a: The normal map and roughness map. Water has little colour detail of its own, so ripples come from the normal map, and glossy reflections come from low roughness. Add transparency or refraction in your material for shallow water.
addedAt: 2026-12-21
addedBy: agent
---

Water textures cover oceans, lakes, ponds, puddles, pools and wet surfaces. Because water is mostly transparent and reflective, the useful part of a water material is often its normal map: it describes the ripples and waves that bend light and break up reflections.

This page searches the texture sites at once and lists free water materials, refreshed automatically. Each card shows its source and licence; most are CC0, but check before shipping.

## What to look for

- **Normal map.** The ripples are what sell the effect. Look for materials that include a normal map, and scroll it at two different speeds in your shader to avoid a visible pattern.
- **Seamless tiling.** Water covers large areas, so a tileable map is essential. Vary the scale between tiles to hide repetition.
- **Resolution.** 1K or 2K is enough for game water. Go higher for close-up renders.
- **Normal map format.** Blender, Three.js, Godot and Unity use OpenGL-style normals; Unreal Engine uses DirectX-style. Flip the green channel if the waves look inverted.

In Blender, mix the texture with a glass or transparent shader. In Three.js, Godot, Unity or Unreal, use it in a water shader with scrolling normals. For the sky it reflects, pair it with a matching HDRI from the related collections.
