# 275. H-Index II

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/h-index-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Same measure as problem 274 (the largest `h` with at least `h` papers cited at least `h` times each), but the citation counts arrive sorted in ascending order and the answer must be found in logarithmic time.

## Idea

In a sorted array, the papers from index `i` to the end are the `n - i` most cited ones, and the least cited among them has `citations[i]` citations. So `h = n - i` is achievable exactly when `citations[i] >= n - i`.

As `i` grows, `citations[i]` does not decrease while `n - i` decreases, so this condition is false for a prefix of indices and true for the rest: a monotone predicate. Binary search finds the first index `i` where it holds, and the answer is `n - i`, the largest achievable value. If no index qualifies, `i = n` and the answer is `0`.

## Steps

1. `lo = 0`, `hi = n` (search space includes `n`, meaning "none").
2. While `lo < hi`: `mid = (lo + hi) / 2`; if `citations[mid] >= n - mid`, set `hi = mid`, else `lo = mid + 1`.
3. Return `n - lo`.

## Complexity

- **Time:** O(log n).
- **Space:** O(1).
