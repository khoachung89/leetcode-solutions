# 3925. Concatenate Array With Reverse

**Difficulty:** Easy · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/concatenate-array-with-reverse/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Return an array twice as long as the input: the input itself followed by the input read backwards.

## Idea
Fill position `i` with `nums[i]` and position `i + n` with `nums[n - 1 - i]`.

## Steps
1. Allocate an array of length `2n`.
2. For each `i`, set `ans[i] = nums[i]` and `ans[i + n] = nums[n - 1 - i]`.

## Complexity
- **Time:** O(n).
- **Space:** O(n) for the output.
