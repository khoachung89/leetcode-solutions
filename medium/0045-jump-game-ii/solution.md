# 45. Jump Game II

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/jump-game-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each array entry says how far forward you may jump from that index (any distance from 1 up to that value). Starting at index 0, return the fewest jumps needed to reach the last index; reaching it is guaranteed to be possible.

## Idea

Think of it as a breadth-first search where each "level" is a contiguous window of indices. With 0 jumps you can be only at index 0. The indices reachable with exactly one more jump form the next window, which runs up to the farthest `i + nums[i]` over the current window. Because windows are contiguous, we never need a queue: we just track where the current window ends and how far the next one reaches.

## Steps

1. `jumps = 0`, `currentEnd = 0`, `farthest = 0`.
2. For each index `i` from 0 to `n - 2` (the last index needs no jump from it):
   - `farthest = max(farthest, i + nums[i])`.
   - If `i == currentEnd`, the current window is exhausted: `jumps += 1` and `currentEnd = farthest`.
3. Return `jumps`.

Stopping the loop before the last index matters: otherwise reaching the end exactly at a window boundary would count one jump too many. A single-element array returns 0 because the loop never runs.

## Complexity

- **Time:** O(n), a single pass.
- **Space:** O(1).
