# 2025. Maximum Number of Ways to Partition an Array

**Difficulty:** Hard · **Tags:** Array, Hash Table, Counting, Enumeration, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-ways-to-partition-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A pivot splits the array into a non-empty left part and a non-empty right part; it is good when both parts have the same sum. You may replace at most one element with the value `k`. Return the largest number of good pivots you can reach.

## Idea

For the pivot before index `p` (so the left part is `nums[0..p-1]`), define its gap as `left - right = 2 * prefix(p) - total`. The pivot is good when its gap is 0. With no change, the answer is just the number of zero gaps.

Now replace `nums[j]` by `k`, a change of `d = k - nums[j]`. How does each gap move?

- If `j` is in the left part (pivot `p > j`), the left sum grows by `d`: the gap becomes `gap + d`. It is good when `gap == -d`.
- If `j` is in the right part (pivot `p <= j`), the right sum grows by `d`: the gap becomes `gap - d`. It is good when `gap == d`.

So for each `j` we need two counts: pivots at or before `j` whose gap is `d`, and pivots after `j` whose gap is `-d`. Keep two hash maps of gap frequencies, `before` and `after`, and sweep `j` from left to right; after handling `j`, the pivot `j + 1` moves from `after` to `before`. Trying all `n` positions then costs O(n) instead of recomputing every prefix sum for every change (O(n^2)).

## Steps

1. Compute `total` and the gaps of the `n - 1` pivots from a running prefix sum.
2. `best` = number of zero gaps (the no-change option).
3. Put every gap into `after`; `before` starts empty.
4. For each `j` from 0 to n - 1: let `d = k - nums[j]`; update `best` with `before[d] + after[-d]`; then move the gap of pivot `j + 1` (if it exists) from `after` to `before`.
5. Return `best`.

Sums reach about 10^10, so C# uses `long` for prefix sums and gaps.

## Complexity

- **Time:** O(n), one pass to build the gaps and one sweep with O(1) average map operations.
- **Space:** O(n) for the gaps and the two maps.
