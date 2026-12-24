# 3640. Trionic Array II

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/trionic-array-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all subarrays that go strictly up, then strictly down, then strictly up (each part at least one step), return the largest possible sum.

## Idea

Think of a subarray ending at index `i` as being in one of three phases. Keep, for each phase, the best sum of a subarray that ends at `i` and is in that phase:
- `inc1`: a strictly rising run of at least two elements;
- `dec`: a rising run followed by at least one falling step;
- `inc2`: rising, falling, then at least one rising step (a full trionic subarray).

Each step looks only at the pair `nums[i-1], nums[i]`. A rising step extends `inc1` (or starts a new one from `nums[i-1]`) and moves `dec` or `inc2` into `inc2`. A falling step moves `inc1` or `dec` into `dec`. An equal pair kills everything. The answer is the largest `inc2` ever seen. Starting `inc1` from just `nums[i-1]` is what lets the DP drop a negative prefix.

## Steps

1. Set the three states to minus infinity.
2. For each `i >= 1` with `a = nums[i-1]`, `x = nums[i]`:
3. If `a < x`: `inc2 = max(inc2, dec) + x`, `inc1 = max(inc1, a) + x`, `dec = -inf`.
4. If `a > x`: `dec = max(dec, inc1) + x`, `inc1 = inc2 = -inf`.
5. If equal: all three become `-inf`.
6. Track the maximum of `inc2`; sums need 64-bit integers.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
