# 3334. Find the Maximum Factor Score of Array

**Difficulty:** Medium · **Tags:** Array, Math, Number Theory, Least Common Multiple · [Problem on LeetCode](https://leetcode.com/problems/find-the-maximum-factor-score-of-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The factor score of an array is its GCD times its LCM (0 for an empty array). After removing at most one element, report the largest factor score possible.

## Idea

Trying every removal and recomputing from scratch is already fast for these limits, but prefix and suffix GCD/LCM arrays make each removal O(1): the array without `nums[i]` is the prefix before `i` joined with the suffix after `i`. Using 0 as the GCD of nothing and 1 as the LCM of nothing makes the empty array score 0 automatically. LCMs of numbers up to 30 stay around 2.3 * 10^12, so 64-bit integers suffice.

## Steps

1. Build prefix and suffix GCD (starting from 0) and LCM (starting from 1).
2. Start with the score of the whole array.
3. For each `i`, combine the prefix before `i` with the suffix after `i` and keep the best GCD * LCM.

## Complexity

- **Time:** O(n log V).
- **Space:** O(n).
