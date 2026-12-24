# 1526. Minimum Number of Increments on Subarrays to Form a Target Array

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Stack, Greedy, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-increments-on-subarrays-to-form-a-target-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Start from an all-zero array of the same length as `target`. One operation adds 1 to every element of some contiguous range. Find the fewest operations that turn the zeros into `target`.

## Idea
Think of `target` as a skyline built from horizontal layers, each layer being one operation over a contiguous range. Going from index `i - 1` to `i`:
- if the height goes down or stays, every layer needed at `i` can simply be continued from `i - 1`, so nothing new starts;
- if it goes up by `d`, exactly `d` new layers must start at `i`, because only `target[i - 1]` layers can pass through `i - 1`.

So the answer is `target[0]` (the layers that start at index 0) plus the sum of all positive rises `max(0, target[i] - target[i - 1])`. This count is both necessary (every rise forces new starts) and enough (continue layers while possible, end them when the height drops).

## Steps
1. Set `ops = target[0]`.
2. For each `i` from 1, if `target[i] > target[i - 1]`, add the difference to `ops`.
3. Return `ops`.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
