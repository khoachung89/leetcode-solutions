# 667. Beautiful Arrangement II

**Difficulty:** Medium · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/beautiful-arrangement-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Arrange the numbers `1..n` so that the absolute differences between neighbours take exactly `k` distinct values (`1 <= k < n`). Any arrangement that does this is accepted.

## Idea

Two building blocks:

- An increasing run `1, 2, 3, ...` only produces the difference 1.
- A zigzag between the two ends of a range, `a, b, a + 1, b - 1, ...`, produces the differences `b - a`, `b - a - 1`, ..., `1`, each exactly once.

So write `1, 2, ..., n - k - 1` first (only difference 1), then zigzag over the remaining `k + 1` numbers `n - k .. n`: `n - k, n, n - k + 1, n - 1, ...`. The zigzag gives the differences `k, k - 1, ..., 1`, the step from the prefix into it is `1`, so exactly `k` distinct differences appear in total.

Example, `n = 6, k = 3`: `1, 2` then `3, 6, 4, 5`; the differences are `1, 1, 3, 2, 1`.

## Steps

1. Append `1 .. n - k - 1`.
2. Set `lo = n - k`, `hi = n`; while `lo <= hi`, append `lo` (then `lo += 1`) and, if still `lo <= hi`, append `hi` (then `hi -= 1`).
3. Return the list.

## Complexity

- **Time:** O(n).
- **Space:** O(1) besides the output.
