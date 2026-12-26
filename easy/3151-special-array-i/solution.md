# 3151. Special Array I

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/special-array-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether every pair of neighbouring elements in the array has one even and one odd value.

## Idea

The rule only looks at adjacent pairs, so scan the pairs and stop at the first one whose two values have the same parity. A single element has no pairs and passes.

## Steps

1. For each `i` from 0 to `n - 2`, compare `nums[i] % 2` with `nums[i + 1] % 2`.
2. If they are equal, return false.
3. Return true.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
