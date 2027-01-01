---
subtitle: "How late can you cross a sill on your way back? Use the heights at high and low water to estimate the depth available at your chosen time."
seoTitle: "How to calculate the height of tide at a given time"
description: "Estimate tidal height on the rise and fall, then use a worked example to find the latest time to pass."
title: Calculation of the water level
weight: 2
---
## Read the tide table first

Use local predictions for the correct date. Check the time zone, any secondary port corrections and the common datum for chart and tide table. Identify the two extremes bracketing the passage. Add the rise from low water (LW) or subtract the fall from high water (HW).

{{< figure caption="Simplified tidal curve" src="../images/tide-sinusoidale.png" >}}

The rule of twelfths is an **estimate** for a roughly sinusoidal tide. Use the local curve for a critical passage. A tidal hour is one sixth of the interval between extremes. Range is HW height minus LW height.

## Plot a rising tide

From 06:06 (LW, 3.10 m) to 12:12 (HW, 6.40 m), each tidal hour lasts 61 minutes. One twelfth of the range is 3.30 / 12 = 0.275 m. Round only the final results.

{{< figure caption="Plotting on graph paper" src="../images/tide-calculation.png" >}}

| Time | 06:06 | 07:07 | 08:08 | 09:09 | 10:10 | 11:11 | 12:12 |
|---|---|---|---|---|---|---|---|
| Rise over interval | — | 1/12 | 2/12 | 3/12 | 3/12 | 2/12 | 1/12 |
| Height (m) | 3.10 | 3.38 | 3.93 | 4.75 | 5.58 | 6.13 | 6.40 |

## Calculate a falling tide and a deadline

**HW at 10:38, 5.55 m. LW at 17:09, 2.50 m.** A tidal hour lasts 391 / 6 ≈ 65.17 minutes. Range is 3.05 m.

1. At 12:12, 94 minutes have elapsed, or 1.442 tidal hours. The fall is one twelfth plus twice the fractional hour in twelfths, about 1.885 twelfths using unrounded values.
2. Height is 5.55 − 1.885 × 3.05 / 12 ≈ **5.07 m**. Check that it decreases.
3. When does height reach 3 m? The remaining fall to LW is 0.50 m, or 0.50 × 12 / 3.05 ≈ 1.967 twelfths. Count back one tidal hour and 0.967 / 2 of the previous hour. That is about 97 minutes before 17:09, giving **15:32**.

What if LW were at 10:38 and HW at 17:09, keeping their respective heights?

{{< details title="Answer" >}}
Add 0.48 m to 2.50 m. At 12:12 the height is **2.98 m**. It reaches 3 m about 97 minutes after LW, around **12:15**.
{{< /details >}}

## Check clearance

High pressure tends to lower sea level and low pressure tends to raise it. Wind can reinforce or offset this effect. Check observed levels and surge forecasts. Avoid applying a correction twice.

- Available depth = corrected tidal height plus a positive sounding, or **minus** the drying height of a rock above chart datum.
- Required depth = draught with foils in sailing position plus allowances for sea state, uncertainty and under-keel clearance.

With a predicted height of 2.00 m, a negative surge of 0.20 m and a drying height of 0.60 m, depth is 1.20 m. A draught of 0.90 m and an illustrative margin of 0.40 m require 1.30 m. **Go around.** These figures are fictional. Check the return passage too.

[Shom predictions](https://maree.shom.fr/) · [Storm surge](https://www.refmar.shom.fr/faq)
