---
subtitle: "You’re steering towards a buoy but the tide is setting you sideways. Use your passage time to find the right tidal stream arrow and plot your track over the ground."
description: "Read tidal stream arrows and plot a ground track to work out how to allow for current."
title: "Plotting ground track and compensating for current"
practice: 4
weight: 24
---

## From tide table to the right arrow

Tidal changes in water level drive flows shaped by depth and coastline. Flood is the incoming stream, ebb the outgoing stream. The stream reverses at the turn. Slack water, when flow becomes weak, need not coincide with local high or low water.

1. Read the atlas reference port and key. Use one time zone. With reference high water at 14:20, use HW − 2 at 12:20.

2. Read the direction the current flows **towards** and the applicable spring or neap rate as directed by the key. Check units. Wind direction names where wind comes from.

3. Compare arrows at the headland, offshore and behind the island. Narrow passages can accelerate flow. Wind shelter does not guarantee weak current.

## Add displacements

Heading is where the bow points. Track through water includes leeway. Ground track adds current. Use the same time interval for both vectors.

<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Velocity triangle, north up" width="100%" viewBox="0 0 520 300"><rect width="520" height="300" rx="12" fill="#edf7fa"/><g font-family="sans-serif" font-size="16" fill="#14364d"><path d="M180 250L180 50" fill="none" stroke="#126686" stroke-width="3" stroke-dasharray="none"/><path d="M180 50L330 50" fill="none" stroke="#b64a14" stroke-width="3" stroke-dasharray="none"/><path d="M180 250L330 50" fill="none" stroke="#146747" stroke-width="3" stroke-dasharray="7 4"/><path d="M172 65L180 50L188 65Z" fill="#126686"/><path d="M315 42L330 50L315 58Z" fill="#b64a14"/><text x="160" y="269">A</text><text x="158" y="49">B</text><text x="340" y="52">C</text><text x="192" y="31">3 kn → E</text><text x="20" y="149">Water • 4 kn N</text><text x="274" y="167">Ground • 5 kn</text><text x="275" y="191">037°</text><text x="395" y="28">N ↑</text></g></svg>

Fictional 15-minute run. From A to B, 4 knots north gives 1 nautical mile. From B to C, 3 knots east adds 0.75 miles. AC measures 1.25 miles, or 5 knots over ground at about 037°. Both components act simultaneously.

**At 4 knots through water, what water track produces a northerly ground track?**

{{< details title="Answer" >}}
You need 3 knots west. The angle is arcsin(3/4) ≈ 48.6° west of north, giving **311°**. Northward progress falls to √(16 − 9) ≈ 2.65 knots. Check that the wind permits that track, then allow for leeway when steering.
{{< /details >}}

**Water speed drops to 2 knots. Can you hold the same ground track?**

{{< details title="Answer" >}}
No. Even heading due west without leeway cannot cancel 3 knots east. Revise the plan before the headland. Check transits and time to shelter.
{{< /details >}}

[Back to my checklist]({{< relref "/docs/annexes/self-evaluation" >}})

[Shom, atlas des courants](https://services.data.shom.fr/static/specifications/Descriptif_contenu_produit_Atlas_courant2D_netcdf.pdf) · [Shom](https://maree.shom.fr/)
