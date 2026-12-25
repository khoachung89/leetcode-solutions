# 2518. Number of Great Partitions

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/number-of-great-partitions/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Split an array of positive numbers into two ordered groups (every element goes to exactly one group). A split is good when each group sums to at least `k`. Count the good splits modulo `10^9 + 7`.

## Idea

Counting good splits directly is hard because the numbers can be huge. Count the bad ones instead. There are `2^n` splits in all (each element picks group 1 or group 2). A split is bad when group 1 sums to less than `k` or group 2 does. If the total is at least `2k`, both cannot be below `k` at once, so the two kinds of bad splits do not overlap and each kind has the same count: the number of subsets with sum `< k`. That count is a 0/1 knapsack over sums `0..k-1`, which is small (`k <= 1000`), and elements larger than `k` simply never fit.

If the total is below `2k`, no split can be good, so the answer is 0.

## Steps

1. If `sum(nums) < 2k`, return 0.
2. `dp[s]` = number of subsets with sum exactly `s`, for `s < k`; start with `dp[0] = 1`.
3. For each `x`, update `dp[s] += dp[s - x]` for `s` from `k - 1` down to `x`, and double the running `2^n`.
4. Let `small = sum(dp)`. Return `2^n - 2 * small` modulo `10^9 + 7`.

## Complexity

- **Time:** O(n * k).
- **Space:** O(k).
