# 2552. Count Increasing Quadruplets

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Binary Indexed Tree, Enumeration, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-increasing-quadruplets/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The array is a permutation of `1..n`. Count index quadruples `i < j < k < l` whose values satisfy `nums[i] < nums[k] < nums[j] < nums[l]` (the middle two are "swapped").

## Idea

Keep, for every index `j`, a counter `dp[j]` = number of pairs `(i, k)` already seen with `i < j < k` and `nums[i] < nums[k] < nums[j]` (a "1-3-2" pattern with `j` as the peak). Scan a new index `cur` from left to right and look at every `j < cur`, counting on the way how many earlier indices hold a value below `nums[cur]`:

- If `nums[j] < nums[cur]`, then `cur` can play `l` for every triple stored at `j`, so add `dp[j]` to the answer.
- If `nums[j] > nums[cur]`, then `cur` can play `k` for peak `j`; every index before `j` with a value below `nums[cur]` can be `i`. That number is exactly the running counter at this moment, so add it to `dp[j]`.

Both updates are O(1), giving O(n^2) overall, with no 4-level loop.

## Steps

1. `dp = [0] * n`, `ans = 0`.
2. For each `cur`: set `smaller = 0`; for `j` from 0 to `cur - 1`:
   - if `nums[j] < nums[cur]`: `smaller += 1`, `ans += dp[j]`;
   - else: `dp[j] += smaller`.
3. Return `ans` (it can reach about `10^13`, so use 64-bit integers).

## Complexity

- **Time:** O(n^2).
- **Space:** O(n).
