# 4114. Count Consistent Subarrays II

**Difficulty:** Hard · **Tags:** none listed · [Problem on LeetCode](https://leetcode.com/problems/count-consistent-subarrays-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the subarrays whose bitwise AND equals their smallest element, now for arrays of up to 2 * 10^5 values, so the answer needs 64 bits.

## Idea
The AND of a set of numbers is a submask of each of them, so it is at most the minimum. If the AND equals some element of the subarray, that element is a submask of all the others, hence the minimum. So:

> a subarray is consistent exactly when its AND value appears inside it.

Fix the right end `r`. As the left end `l` moves left, the AND can only lose bits, so it takes at most about 21 distinct values (values are below 2^20), and each value covers a contiguous range of left ends `[lo, hi]`. This list of groups for `r` is built from the list for `r - 1` by AND-ing every value with `nums[r]` and merging equal neighbours.

For a group with value `v` and left ends `[lo, hi]`, the subarray `nums[l..r]` contains `v` exactly when the last occurrence `p` of `v` at or before `r` satisfies `p >= l`. So the good left ends are `[lo, min(hi, p)]`, which is a range length, computed in O(1) once we keep a map `last[value] = latest index`.

## Steps
1. Keep `last` (value to latest index) and the group list `(value, lo)` with `lo` decreasing.
2. For each `r`: set `last[nums[r]] = r`; build the new groups starting from `(nums[r], r)` and AND-ing in the old ones, merging equal values (the merged group keeps the smaller `lo`).
3. Walk the groups with `hi` starting at `r`; add `max(0, min(hi, last[v]) - lo + 1)`; then `hi = lo - 1`.

## Complexity
- **Time:** O(n log V), about 21 groups per right end.
- **Space:** O(n) for `last` in the worst case, O(log V) for the groups.
