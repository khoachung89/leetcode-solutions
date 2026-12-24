# 3250. Find the Count of Monotonic Pairs I

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Combinatorics, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/find-the-count-of-monotonic-pairs-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the ways to split each `nums[i]` into `arr1[i] + arr2[i]` with non-negative parts so that `arr1` never decreases and `arr2` never increases, modulo `10^9 + 7`. Values are at most 50.

## Idea

Once `arr1[i]` is chosen, `arr2[i]` is fixed, so the state is just the last value of `arr1`. Going from `arr1[i-1] = k` to `arr1[i] = j` needs `k <= j` (arr1 rises) and `nums[i-1] - k >= nums[i] - j` (arr2 falls), that is `k <= j - d` with `d = max(0, nums[i] - nums[i-1])`. The second condition is the stronger one, so each new state is one prefix sum of the previous row.

## Steps

1. Start with `dp[j] = 1` for `0 <= j <= nums[0]`.
2. For each next index, build prefix sums of `dp` and set `new[j] = prefix[j - d]` for `d <= j <= nums[i]`.
3. Return the sum of the last row modulo `10^9 + 7`.

## Complexity

- **Time:** O(n * M) with M = max(nums).
- **Space:** O(M).
