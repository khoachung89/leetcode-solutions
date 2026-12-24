# 3721. Longest Balanced Subarray II

**Difficulty:** Hard · **Tags:** Array, Hash Table, Divide and Conquer, Segment Tree, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/longest-balanced-subarray-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the longest contiguous subarray in which the number of distinct even values equals the number of distinct odd values (0 if there is none).

## Idea

Fix the right end `r` and look at every left end `l` at once: let `f[l]` be (distinct evens) minus (distinct odds) in `nums[l..r]`. When `r` moves to a value `x` whose previous occurrence is `p`, `x` becomes a new distinct value exactly for the left ends `p+1..r`, so `f` gets `+1` (even `x`) or `-1` (odd `x`) on that range: a range add.

We want the leftmost `l <= r` with `f[l] = 0`. Going from `l+1` to `l` adds one element, which changes `f` by at most 1, so `f` never jumps over 0. Hence a segment-tree node lying inside `[0, r]` contains a zero exactly when `min <= 0 <= max`, and we can walk down to the leftmost such leaf.

## Steps

1. Keep a lazy segment tree over left ends storing min, max and a pending add.
2. For each `r`: let `p` be the last index of `nums[r]` (or -1); add `+1` or `-1` on `[p+1, r]`; remember `r` as the last index.
3. Descend from the root, skipping nodes beyond `r` and fully covered nodes whose range `[min, max]` excludes 0; the first leaf reached is the leftmost zero.
4. Update the answer with `r - l + 1`.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n).
