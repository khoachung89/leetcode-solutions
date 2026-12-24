# 780. Reaching Points

**Difficulty:** Hard · **Tags:** Math, Euclidean Algorithm, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/reaching-points/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

From a point `(x, y)` you may move to `(x + y, y)` or `(x, x + y)`. Decide whether the point `(sx, sy)` can reach `(tx, ty)`. All coordinates are positive.

## Idea

Going forward branches two ways at every step, but going backward does not: in `(tx, ty)` the larger coordinate must have been produced by adding the smaller one, so the previous point is unique. Repeatedly subtracting the smaller from the larger is slow when one is much bigger (e.g. `(10^9, 1)`), but a run of identical subtractions is one modulo, exactly as in Euclid's gcd algorithm. Care is needed when the smaller coordinate already equals its start value: then only the larger one may still shrink, and it must reach its start value in whole steps of the smaller one.

## Steps

1. While `tx >= sx` and `ty >= sy`:
   - If `(tx, ty) == (sx, sy)`, return true.
   - If `tx > ty`: if `ty > sy`, set `tx %= ty`; otherwise return `(tx - sx) % ty == 0`.
   - If `ty > tx`: symmetric.
   - If `tx == ty` (and not the start), there is no valid parent: return false.
2. Return false once a coordinate drops below its start value.

## Complexity

- **Time:** O(log max(tx, ty)), like Euclid's algorithm.
- **Space:** O(1).
