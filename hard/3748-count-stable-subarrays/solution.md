# 3748. Count Stable Subarrays

**Difficulty:** Hard · **Tags:** Array, Binary Search, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-stable-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Call a subarray stable when it contains no inversion, i.e. it is non-decreasing. For each query `[l, r]`, count the stable subarrays lying completely inside `nums[l..r]`. Answers can exceed 32 bits.

## Idea

A subarray is stable exactly when it lies inside one maximal non-decreasing run. Split the array into those runs once:

- `start[j]`: first index of the run containing `j`, so `j - start[j] + 1` stable subarrays end at `j` in the whole array;
- `end[j]`: last index of that run;
- `pre[j]`: prefix sums of `j - start[j] + 1`.

For a query `[l, r]`, only the run containing `l` is affected by the left border: inside the window it is the piece `l..m` with `m = min(r, end[l])`, which contributes `len * (len + 1) / 2` subarrays (`len = m - l + 1`). Every index after `m` belongs to a run that starts at or after `m + 1 > l`, so the border never cuts it and its whole-array count is right: add `pre[r + 1] - pre[m + 1]`. The right border needs no fix because we count subarrays by their right end.

## Steps

1. Build `start` from the left and `end` from the right.
2. Build the prefix sums `pre`.
3. For each query compute `m`, the triangular count of `l..m`, and the prefix-sum part for `m + 1..r`.

## Complexity

- **Time:** O(n + q).
- **Space:** O(n).
