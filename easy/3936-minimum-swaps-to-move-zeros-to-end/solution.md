# 3936. Minimum Swaps to Move Zeros to End

**Difficulty:** Easy · **Tags:** Array, Two Pointers · [Problem on LeetCode](https://leetcode.com/problems/minimum-swaps-to-move-zeros-to-end/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Any two positions of the array may be swapped in one step. Find the fewest swaps that leave every zero after every non-zero value (the order of the other values does not matter).

## Idea
If the array has `z` zeros, the final array must hold non-zeros in its first `n - z` slots and zeros in the last `z`. A zero sitting in the first part is misplaced, and so is a non-zero sitting in the last part; there are exactly as many of each. One swap can fix at most one misplaced zero (it moves one zero out of the front part), and swapping each misplaced zero with a misplaced non-zero fixes two wrong cells at once. So the answer is the number of zeros among the first `n - z` positions.

## Steps
1. Count the zeros `z`.
2. Count the zeros among indexes `0 .. n - z - 1` and return that count.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
