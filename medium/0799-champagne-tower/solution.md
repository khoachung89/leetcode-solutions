# 799. Champagne Tower

**Difficulty:** Medium · **Tags:** Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/champagne-tower/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Glasses of one cup each are stacked in a triangle (row `r` has `r + 1` glasses). Some cups of champagne are poured into the top glass; whatever overflows a glass splits evenly into the two glasses below it. Return how full a given glass is, as a fraction between 0 and 1.

## Idea

Simulating the pouring over time is unnecessary: only the total amount that ever flows **into** each glass matters. A glass that receives `a` cups keeps `min(1, a)` and sends `(a - 1) / 2` to each of the two glasses under it when `a > 1`. That defines each row from the previous one, like Pascal's triangle, so we push the flow down row by row until the queried row and clamp the answer to 1.

## Steps

1. Start with the top row `[poured]`.
2. For each row until `query_row`: create the next row of zeros; for each glass with inflow `a > 1`, add `(a - 1) / 2` to the two glasses below it.
3. Return `min(1, row[query_glass])`.

## Complexity

- **Time:** O(R²) for `R = query_row` (at most 100).
- **Space:** O(R) for two rows.
