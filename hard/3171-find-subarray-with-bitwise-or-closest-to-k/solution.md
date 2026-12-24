# 3171. Find Subarray With Bitwise OR Closest to K

**Difficulty:** Hard · **Tags:** Array, Binary Search, Bit Manipulation, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/find-subarray-with-bitwise-or-closest-to-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Over all non-empty contiguous subarrays, take the bitwise OR of the elements and find the smallest possible absolute difference between that OR and `k`.

## Idea

There are O(n^2) subarrays, but far fewer distinct OR values. Fix the right end `r` and move the left end leftwards: the OR can only gain bits, never lose them, and each change adds at least one bit. With values below 2^30 that means at most about 31 distinct ORs end at `r`.

So keep the list of distinct ORs of subarrays ending at the previous index. The list for `r` is `nums[r]` followed by each old value OR-ed with `nums[r]`, dropping consecutive duplicates (the list stays increasing, so duplicates are adjacent). Compare every value in the list with `k`.

## Steps

1. `ors = []`, `best = ∞`.
2. For each `x`: build `nxt = [x]`, then for each `v` in `ors` append `v | x` if it differs from the last item.
3. Replace `ors` with `nxt` and update `best` with `|k - v|` for each value.
4. Return `best`.

## Complexity

- **Time:** O(n · log(max)), about 31 values per index.
- **Space:** O(log(max)).
