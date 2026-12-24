# 3500. Minimum Cost to Divide Array Into Subarrays

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Prefix Sum, Li Chao Tree · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-divide-array-into-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split the array into consecutive pieces. The `i`-th piece (counting from 1), ending at index `r`, costs `(nums[0] + ... + nums[r] + k * i)` times the sum of `cost` over that piece. Minimise the total.

## Idea

The awkward part is the piece number `i`: a DP over "where the last piece ends" would also have to remember how many pieces came before. Rewrite that term instead. With `C_1, C_2, ..., C_m` the cost sums of the pieces,

`k * (1·C_1 + 2·C_2 + ... + m·C_m) = k * (S_1 + S_2 + ... + S_m)`,

where `S_j = C_j + C_(j+1) + ... + C_m` is the cost of everything from the start of piece `j` to the end of the array. So each piece starting at `l` pays `k * (cost suffix sum from l)`, which depends only on `l`. The piece number is gone.

Now with prefix sums `PN` (nums) and `PC` (cost):

`dp[r] = min over l < r of dp[l] + PN[r] * (PC[r] - PC[l]) + k * (PC[n] - PC[l])`,

where `dp[r]` is the best cost of splitting the first `r` elements. With `n <= 1000` the O(n²) loop is fast enough. (Each candidate is a line in `PN[r]`, so a convex hull trick or Li Chao tree would give O(n log n), but it is not needed.)

## Steps

1. Build prefix sums of `nums` and `cost`.
2. `dp[0] = 0`; for each `r`, take the minimum over `l` of the formula above.
3. Return `dp[n]`. Use 64-bit integers.

## Complexity

- **Time:** O(n²).
- **Space:** O(n).
