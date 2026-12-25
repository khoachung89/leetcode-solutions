# 441. Arranging Coins

**Difficulty:** Easy · **Tags:** Math, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/arranging-coins/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a staircase where row `i` needs exactly `i` coins. With `n` coins, how many rows are complete?

## Idea

`k` complete rows use `1 + 2 + ... + k = k(k+1)/2` coins, which grows with `k`. So we want the largest `k` with `k(k+1)/2 <= n`: a monotone condition, ideal for binary search on `k`. (The closed form `floor((sqrt(8n+1) - 1) / 2)` also works, but floating point needs care near perfect squares.)

## Steps

1. Search `k` in `[0, n]`.
2. Take the upper middle `mid`; if `mid(mid+1)/2 <= n`, move `lo = mid`, else `hi = mid - 1`.
3. Return `lo`.

`mid * (mid + 1)` can exceed 32 bits, so C# uses `long`.

## Complexity

- **Time:** O(log n).
- **Space:** O(1).
