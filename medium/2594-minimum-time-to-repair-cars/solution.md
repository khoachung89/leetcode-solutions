# 2594. Minimum Time to Repair Cars

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-to-repair-cars/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each mechanic has a rank `r` and needs `r * k^2` minutes to repair `k` cars. All mechanics work at the same time. Find the least number of minutes in which they can repair the given number of cars together.

## Idea

Turning the question around makes it easy: in `t` minutes a mechanic of rank `r` can finish `floor(sqrt(t / r))` cars, and the total over all mechanics only grows with `t`. That monotonic yes/no test ("can they finish within `t`?") is exactly what binary search on the answer needs. The upper bound is the time the best mechanic would need alone, `min(rank) * cars^2` (up to 10^14, so use 64-bit integers). Use an exact integer square root: a floating `sqrt` can be off by one near perfect squares.

## Steps

1. `lo = 1`, `hi = min(ranks) * cars * cars`.
2. While `lo < hi`, take `mid`; count `sum(isqrt(mid / r))` over all ranks.
3. If the count reaches `cars`, set `hi = mid`, else `lo = mid + 1`.
4. Return `lo`.

## Complexity

- **Time:** O(n log(min(rank) · cars^2)).
- **Space:** O(1).
