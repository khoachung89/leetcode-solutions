# 2929. Distribute Candies Among Children II

**Difficulty:** Medium · **Tags:** Math, Combinatorics, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/distribute-candies-among-children-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The same counting question as 2928 (three children, `n` identical candies, at most `limit` each, zero allowed), but `n` and `limit` go up to a million, so the answer can be in the hundreds of billions.

## Idea

A double loop is too slow at this size, and even a single loop over the first child's share (O(min(n, limit))) is only borderline-comfortable. Counting with a formula is O(1).

Unrestricted, `m` candies split among three children in `C(m + 2, 2) = (m + 2)(m + 1) / 2` ways (stars and bars). Subtract the splits where some child exceeds the cap, by inclusion-exclusion: forcing a chosen child above the cap means pre-giving them `limit + 1` candies. With `over = limit + 1` and `ways(m) = 0` when `m < 0`:

`answer = ways(n) - 3·ways(n - over) + 3·ways(n - 2·over) - ways(n - 3·over)`.

The result can exceed 32 bits (about `5·10^11` for the largest inputs), so it needs a 64-bit integer; in JavaScript it is still exact because it is well below `2^53`.

## Steps

1. Define `ways(m) = (m + 2)(m + 1) / 2` for `m >= 0`, else 0, computed in 64-bit arithmetic.
2. Set `over = limit + 1`.
3. Return `ways(n) - 3·ways(n - over) + 3·ways(n - 2·over) - ways(n - 3·over)`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
