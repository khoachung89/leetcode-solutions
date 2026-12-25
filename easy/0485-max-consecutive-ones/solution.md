# 485. Max Consecutive Ones

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/max-consecutive-ones/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In an array of 0s and 1s, find the length of the longest block of 1s that sit next to each other.

## Idea

Keep the length of the run of 1s that ends at the current position. A 1 extends it, a 0 resets it to zero. The answer is the largest value this counter ever reaches.

## Steps

1. Set `best = 0`, `run = 0`.
2. For each element: if it is 1, `run += 1`; otherwise `run = 0`.
3. Update `best = max(best, run)`.
4. Return `best`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
