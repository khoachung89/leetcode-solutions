# 3708. Longest Fibonacci Subarray

**Difficulty:** Medium · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/longest-fibonacci-subarray/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A contiguous piece of the array is "Fibonacci" when every element from its third one on equals the sum of the two before it (pieces of length 1 or 2 always qualify). Return the length of the longest such piece.

## Idea

The condition only looks at three neighbours, so validity is local: a piece is Fibonacci exactly when the check `nums[i] == nums[i-1] + nums[i-2]` holds for every `i` inside it from its third position on. Walk once and keep the length of the current run. When the check holds the run grows by one; when it fails, the best piece ending at `i` is just the last two elements, length 2.

## Steps

1. Start with `best = cur = 2`.
2. For `i` from 2: if `nums[i] == nums[i-1] + nums[i-2]` then `cur += 1`, else `cur = 2`.
3. Keep the largest `cur` in `best` and return it.

## Complexity

- **Time:** O(n)
- **Space:** O(1)

Note: the sum of two values can exceed the 32-bit range, so C# compares in 64-bit.
