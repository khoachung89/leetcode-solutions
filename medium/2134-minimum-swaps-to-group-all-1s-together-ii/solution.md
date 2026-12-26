# 2134. Minimum Swaps to Group All 1's Together II

**Difficulty:** Medium · **Tags:** Array, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/minimum-swaps-to-group-all-1s-together-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A circular binary array may have any two elements swapped. Find the fewest swaps that bring all the 1s into one contiguous block (the block may wrap around the end).

## Idea

Let `k` be the number of 1s. The final block is some circular window of length `k`. For a fixed window, every 0 inside it must be swapped with a 1 outside it, and one swap fixes one such 0, so the cost is `k - (ones already in the window)`. Minimising cost means finding the circular window of length `k` with the most 1s, which a fixed-size sliding window does in one pass using indices modulo `n`.

## Steps

1. Count `k`, the number of 1s. If `k == 0`, return 0.
2. Count the 1s in the first `k` cells.
3. For each start `1..n-1`, add the cell entering the window (`(start + k - 1) % n`) and remove the cell leaving it (`start - 1`); keep the maximum.
4. Return `k - max`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
