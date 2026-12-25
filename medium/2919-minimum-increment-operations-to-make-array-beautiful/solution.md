# 2919. Minimum Increment Operations to Make Array Beautiful

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/minimum-increment-operations-to-make-array-beautiful/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation adds 1 to one element. Find the fewest operations so that every subarray of length three or more has a maximum of at least `k`.

## Idea

Longer subarrays contain a length-3 window, so the condition is simply: every window of three consecutive elements holds a value `>= k`. Equivalently, the indexes whose value is (made) `>= k` must leave no gap of three in a row. Raising an element costs `max(0, k - nums[i])`, and raising further is pointless.

Let `dp[i]` be the cheapest cost for the prefix ending at `i` given that `i` is raised. The previous raised index must be `i-1`, `i-2` or `i-3` (or none, if `i < 3`), so `dp[i] = cost(i) + min(dp[i-1], dp[i-2], dp[i-3])`, with missing entries counting as 0. The last raised index must be among the final three, so the answer is the minimum of the last three `dp` values. Only three values need to be kept.

## Steps

1. Keep `a, b, c` = `dp` at `i-3, i-2, i-1`, all starting at 0.
2. For each element, `cur = max(0, k - x) + min(a, b, c)`, then shift: `a, b, c = b, c, cur`.
3. Return `min(a, b, c)`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
