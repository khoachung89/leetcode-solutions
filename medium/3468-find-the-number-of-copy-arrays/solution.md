# 3468. Find the Number of Copy Arrays

**Difficulty:** Medium · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/find-the-number-of-copy-arrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count arrays `copy` whose consecutive differences equal those of `original` and whose every entry stays within its own bound `[lo_i, hi_i]`.

## Idea

Equal differences mean the whole copy is `original` shifted by a constant: `copy[i] = copy[0] + (original[i] - original[0])`. So the only free choice is `copy[0]`, and each bound turns into a range for it: `lo_i - shift_i <= copy[0] <= hi_i - shift_i`. Intersect all those ranges and count the integers inside.

## Steps

1. Start with `[lo, hi] = bounds[0]`.
2. For each `i`, `shift = original[i] - original[0]`; `lo = max(lo, bounds[i][0] - shift)`, `hi = min(hi, bounds[i][1] - shift)`.
3. Return `max(0, hi - lo + 1)`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

Shifted bounds can reach `2 · 10^9` in size, so C# works in `long`.
