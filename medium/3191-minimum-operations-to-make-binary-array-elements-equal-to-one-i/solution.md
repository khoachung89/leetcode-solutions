# 3191. Minimum Operations to Make Binary Array Elements Equal to One I

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation, Queue, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-binary-array-elements-equal-to-one-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A binary array may be changed by flipping any three consecutive elements at once. Find the fewest flips that turn every element into 1, or `-1` if that cannot be done.

## Idea

Flipping the same window twice does nothing and the order of flips does not matter, so a solution is just a set of window starts. Look at the leftmost element: only the window starting at index 0 covers it, so it is flipped exactly when `nums[0]` is 0. Once that is decided, index 1 is covered only by windows starting at 0 or 1, and the first is already fixed, so its window is forced too. Going left to right, each window start is forced, which makes the greedy both correct and minimal. At the end the last two elements are covered by no further window; if either is 0 the task is impossible.

## Steps

1. For `i` from 0 to `n - 3`: if `nums[i]` is 0, flip `nums[i..i+2]` and count one operation.
2. If the last two elements are both 1, return the count; otherwise return `-1`.

## Complexity

- **Time:** O(n).
- **Space:** O(1) extra (the input is modified in place).
