# 4151. Sum of Subarray Extremum Ratios IV

**Difficulty:** Hard · **Tags:** Array, Math, Monotonic Stack, Union Find · [Problem on LeetCode](https://leetcode.com/problems/sum-of-subarray-extremum-ratios-iv/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array has distinct values up to `10^5`. For every subarray take the integer part of maximum divided by minimum, and return the total.

## Idea

**Anchor on the minimum.** Values are distinct, so each subarray has one minimum position. With a monotonic stack find `L[i]` and `R[i]`, the nearest smaller elements on each side: `nums[i]` is the minimum of exactly the subarrays `[l, r]` with `L[i] < l <= i <= r < R[i]`.

**Turn the floor into a count.** `floor(mx / v) = #{k >= 1 : mx >= k · v}`. So the contribution of `i` is, summed over `k`, the number of its subarrays whose maximum reaches `T = k · v`:

- `k = 1`: all `(i - L[i]) · (R[i] - i)` subarrays.
- `k >= 2`: all of them minus those whose elements stay below `T`. If `a` and `b` are the nearest indices left and right of `i` with value `>= T` (clipped to `L[i]` and `R[i]`), those are `(i - a) · (b - i)`.

**Harmonic bound.** `k` only runs while `k · v` does not exceed the maximum of the window `(L[i], R[i])` (a sparse-table query), so at most `10^5 / v` thresholds. Values are distinct, so the total over all `i` is at most `10^5 · H(10^5) ≈ 1.2 · 10^6`.

**Offline nearest-greater queries.** Bucket the queries by threshold `T` and process `T` upward. Before handling `T`, delete the position holding value `T - 1`; then "nearest position with value `>= T`" is "nearest position not yet deleted", which a union-find with deletions answers in near-constant time (one DSU pointing left, one pointing right).

## Steps

1. Monotonic stack for `L`, `R`; sparse table for range maximum; `pos[value]`.
2. Add `(i - L[i]) · (R[i] - i)` for every `i`, and put `i` in bucket `T` for `T = 2v, 3v, ...` up to its window maximum.
3. For `T = 2..max`: delete `pos[T - 1]` from both DSUs; for each `i` in bucket `T`, find `a`, `b`, and add `(i - L[i]) · (R[i] - i) - (i - a) · (b - i)`.

## Complexity

- **Time:** O(n log n + V log V · α(n)) where `V = max(nums)`.
- **Space:** O(n log n + V log V) for the sparse table and the buckets.
