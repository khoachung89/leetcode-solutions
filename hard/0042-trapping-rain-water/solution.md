# 42. Trapping Rain Water

**Difficulty:** Hard · **Tags:** Array, Two Pointers, Dynamic Programming, Stack, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/trapping-rain-water/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array gives the heights of side-by-side bars of width 1. After rain, water collects in the dips between bars. Return the total amount of water held.

## Idea

The water above bar `i` is `min(tallest bar to its left, tallest bar to its right) - height[i]` (never negative, because the bar itself counts in both maxima). Computing both maxima for every bar with two prefix arrays works in O(n) time and O(n) space. Two pointers do it with O(1) space:

Keep a pointer at each end, plus `leftMax` (tallest seen from the left) and `rightMax` (tallest seen from the right). If `height[left] < height[right]`, then some bar on the right side is at least as tall as anything we could still need, so the water level at `left` is limited only by `leftMax`. That bar's water is known; settle it and move `left` inward. The mirror argument applies to the right side.

## Steps

1. `left = 0`, `right = n - 1`, `leftMax = rightMax = water = 0`.
2. While `left < right`:
   - If `height[left] < height[right]`: update `leftMax`, add `leftMax - height[left]`, move `left` right.
   - Else: update `rightMax`, add `rightMax - height[right]`, move `right` left.
3. Return `water`.

Updating the maximum *before* adding makes the added amount zero when the current bar is a new maximum, so no special case is needed.

## Complexity

- **Time:** O(n), each bar is visited once.
- **Space:** O(1).
