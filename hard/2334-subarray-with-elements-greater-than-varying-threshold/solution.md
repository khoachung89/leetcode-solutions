# 2334. Subarray With Elements Greater Than Varying Threshold

**Difficulty:** Hard · **Tags:** Array, Stack, Union-Find, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/subarray-with-elements-greater-than-varying-threshold/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the length `k` of any subarray in which every element is greater than `threshold / k`, or return -1 if there is none. Any valid length is accepted.

## Idea

The condition "every element > threshold / k" only depends on the subarray's **minimum**: `min · k > threshold`. For a fixed minimum value, a longer subarray is always better (the bound `threshold / k` drops). So for each element, take the **widest** window in which it is the minimum: it reaches from just after the nearest smaller element on the left to just before the nearest smaller element on the right. A monotonic stack finds those boundaries for all elements in one pass. If any element times its window length beats `threshold`, that length is an answer; if none does, no subarray works, because every subarray's minimum has a window at least as wide.

## Steps

1. With an increasing stack of indices, compute for every `i` the index `left[i]` of the nearest element on the left that is not larger, and `right[i]` of the nearest strictly smaller element on the right (`-1` and `n` if none).
2. For each `i`, let `k = right[i] - left[i] - 1`; if `nums[i] · k > threshold`, return `k`.
3. Return -1.

Ties: stopping the left boundary at an equal value only narrows that element's window; the equal element to its left gets the full window, so no answer is missed.

## Complexity

- **Time:** O(n), each index is pushed and popped once.
- **Space:** O(n) for the stack and the boundary arrays.

`nums[i] · k` can reach 10^14, so use 64-bit arithmetic in C#.
