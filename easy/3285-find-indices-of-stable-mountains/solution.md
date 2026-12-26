# 3285. Find Indices of Stable Mountains

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/find-indices-of-stable-mountains/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Mountains stand in a row with given heights. A mountain (not the first one) counts as stable when the mountain right before it is strictly taller than a given threshold. List the indexes of all stable mountains in increasing order.

## Idea

Stability of mountain `i` depends only on `height[i - 1]`, so one scan from index 1 that compares the previous height with the threshold is all it takes. The first mountain has no predecessor and is never stable.

## Steps

1. Start an empty list.
2. For `i` from 1 to `n - 1`, append `i` when `height[i - 1] > threshold`.
3. Return the list.

## Complexity

- **Time:** O(n).
- **Space:** O(1) besides the output.
