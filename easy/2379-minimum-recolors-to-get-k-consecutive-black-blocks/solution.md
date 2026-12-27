# 2379. Minimum Recolors to Get K Consecutive Black Blocks

**Difficulty:** Easy · **Tags:** String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/minimum-recolors-to-get-k-consecutive-black-blocks/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a row of black (`B`) and white (`W`) blocks, find the fewest whites to repaint black so that some run of `k` neighbouring blocks is all black.

## Idea

Fixing one particular window of length `k` costs exactly the number of whites inside it. So the answer is the smallest white count over all windows of length `k`, which a sliding window updates in O(1) per step: add the block that enters, remove the one that leaves.

## Steps

1. Count the whites in the first `k` blocks; that is the first candidate.
2. Slide the window one block at a time: add 1 if the new block is white, subtract 1 if the dropped block is white.
3. Keep the minimum count seen and return it.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
