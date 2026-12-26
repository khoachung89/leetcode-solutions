# 1186. Maximum Subarray Sum with One Deletion

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/maximum-subarray-sum-with-one-deletion/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick a contiguous, non-empty piece of the array, optionally throw away one element from it (the piece must keep at least one element), and report the largest sum you can end up with.

## Idea

Extend Kadane's algorithm with a second state. For each index track two best sums of pieces that end there: `keep`, where nothing has been removed yet, and `drop`, where exactly one element has been removed. A `drop` piece ending at `x` either already used its deletion earlier and now takes `x` (`drop + x`), or uses the deletion on `x` itself, leaving the best `keep` piece that ended just before (`keep`).

## Steps

1. Start with `keep = arr[0]`, `drop = -infinity` (you cannot delete the only element), `best = arr[0]`.
2. For every later `x`, first update `drop = max(drop + x, keep)` using the old `keep`.
3. Then update `keep = max(keep + x, x)`.
4. Record `best = max(best, keep, drop)` and return it at the end.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1), two running values.
