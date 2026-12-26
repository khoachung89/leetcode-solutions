# 875. Koko Eating Bananas

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/koko-eating-bananas/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are piles of bananas and `h` hours. Eating at speed `k`, each hour finishes up to `k` bananas from a single pile (leftover capacity in that hour is wasted). Find the smallest integer speed that finishes all piles within `h` hours.

## Idea

At speed `k`, a pile of size `p` takes `ceil(p / k)` hours, and the total hours never increase as `k` grows. That monotone yes/no answer ("can we finish at speed `k`?") is exactly what binary search on the answer needs. The search range is `1 .. max(piles)`: at speed `max(piles)` every pile takes one hour, and since `h >= number of piles` that always works.

## Steps

1. `lo = 1`, `hi = max(piles)`.
2. While `lo < hi`: take `mid`; if the total hours at speed `mid` is `<= h`, set `hi = mid`, else `lo = mid + 1`.
3. Return `lo`.

The total hours can exceed 32-bit range (speed 1 on huge piles), so C# sums in a `long`.

## Complexity

- **Time:** O(n log M), where M is the largest pile.
- **Space:** O(1).
