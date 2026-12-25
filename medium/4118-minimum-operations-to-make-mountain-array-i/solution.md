# 4118. Minimum Operations to Make Mountain Array I

**Difficulty:** Medium · **Tags:** none listed · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-mountain-array-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Each operation moves one element up or down by 1, and every element must stay at least 1. Find the fewest operations that turn the array into a mountain (strictly rising to a peak that is not at either end, then strictly falling), or -1 when that is impossible.

## Idea
With fewer than 3 elements no peak can have neighbours on both sides, so the answer is -1. Otherwise a mountain is always reachable, and the cost of a target array `b` is `sum |nums[i] - b[i]|`.

**Bounding the values.** Let `M = max(nums)` and fix a peak `p`. Capping each `b[i]` at `M + n - |i - p|` keeps both sides strictly monotone (it is the minimum of two strictly monotone sequences) and never increases the cost (the cap is above every `nums[i]`). So only values `1..V` with `V = M + n` matter; here `V <= 2000`.

**DP over values.** For the rising part, `left_i[v]` is the cheapest way to make `nums[0..i]` strictly increasing with every value at least 1 and `b[i] < v`. Going one element further is

`left_{i+1}[v] = min over u < v of (|nums[i+1] - u| + left_i[u])`,

a running minimum over `u`, so each step costs O(V). The falling part is the mirror image built from the right end (`right_i[v]`: cheapest strictly decreasing `nums[i..]` with `b[i] < v`).

**Meeting at the peak.** With peak `p` at height `v`, the left neighbour must be below `v` and so must the right neighbour, so the cost is
`left_{p-1}[v] + |nums[p] - v| + right_{p+1}[v]`. Take the minimum over `1 <= p <= n - 2` and `1 <= v <= V`.

## Steps
1. If `n < 3`, return -1. Set `V = max(nums) + n`.
2. Build `right_i` for `i = n-1 .. 1` from the right end and store them.
3. Sweep `p` from the left, maintaining `left_{p-1}`; for each inner `p` try every peak height `v`.
4. Return the minimum found.

## Complexity
- **Time:** O(n · V), about 2 · 10^6 steps.
- **Space:** O(n · V) for the stored right tables.
