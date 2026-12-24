# 3859. Count Subarrays With K Distinct Integers

**Difficulty:** Hard · **Tags:** Array, Hash Table, Sliding Window, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-subarrays-with-k-distinct-integers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the contiguous subarrays that contain exactly `k` different values and in which every one of those values occurs at least `m` times.

## Idea

Fix the right end `r` and ask which left ends `l` work.

**Exactly k distinct.** As `l` moves right, the set of values in `[l, r]` only shrinks. So the left ends with exactly `k` distinct values form an interval `[L1, L2]`. Two standard sliding windows give it: `lo1` = smallest `l` with at most `k` distinct (so `L1 = lo1`), `lo2` = smallest `l` with at most `k - 1` distinct (so `L2 = lo2 - 1`). Both pointers only move right. The interval is non-empty exactly when window 1 holds `k` distinct values.

**The same set throughout.** The sets for `l` in `[L1, L2]` are nested and all have size `k`, so they are the same set `V` = the values of window 1.

**At least m each.** For a value `v`, it occurs at least `m` times in `[l, r]` exactly when `l <= key(v)`, where `key(v)` is the position of the `m`-th last occurrence of `v` up to `r` (or `-1` if `v` has fewer than `m` occurrences so far). So the condition for all of `V` is `l <= C = min over v in V of key(v)`.

The answer for `r` is the size of `[L1, min(L2, C)]`.

**Maintaining C.** `key(v)` only changes when `v` occurs again, which is exactly when we process `r` with `nums[r] = v`; values join `V` at that moment too. So push `(key(x), x)` for `x = nums[r]` into a min-heap at every step, and when reading the top, discard entries whose value has left window 1 or whose key is outdated (lazy deletion). Each push is popped at most once.

## Steps

1. Keep, per value, the list of its positions.
2. For each `r`: add `nums[r]` to both windows, shrink window 1 to at most `k` distinct and window 2 to at most `k - 1` distinct.
3. Push `(key(nums[r]), nums[r])`.
4. If window 1 has `k` distinct values: clean the heap top, `limit = min(lo2 - 1, top key)`, add `max(0, limit - lo1 + 1)`.
5. Return the total (64-bit: up to about 5 · 10^9).

## Complexity

- **Time:** O(n log n) for the heap; the windows are linear.
- **Space:** O(n).
