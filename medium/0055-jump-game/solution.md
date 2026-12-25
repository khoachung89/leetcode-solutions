# 55. Jump Game

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/jump-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You start on the first index of an array. The value at each index is the longest jump allowed from there (any shorter jump is fine too). Decide whether the last index can be reached.

## Idea

The set of reachable indices is always a prefix `0..reach`: if you can land on index `j`, you can also stop short on any index before it. So one number, `reach` (the farthest index reachable so far), describes everything.

Scan left to right. If the current index `i` is beyond `reach`, there is a gap nobody can jump over, so the answer is false. Otherwise `i` is reachable and extends the frontier to `i + nums[i]`. As soon as the frontier covers the last index, the answer is true.

A DP that marks each index good or bad also works, but it is O(n²); the greedy frontier gives the same answer in one pass. See [45. Jump Game II](../0045-jump-game-ii/solution.md) for counting the fewest jumps.

## Steps

1. `reach = 0`.
2. For each index `i`:
   - If `i > reach`, return false.
   - `reach = max(reach, i + nums[i])`.
   - If `reach >= n - 1`, return true.
3. Return true (only reached for safety; the loop returns first).

## Complexity

- **Time:** O(n).
- **Space:** O(1).
