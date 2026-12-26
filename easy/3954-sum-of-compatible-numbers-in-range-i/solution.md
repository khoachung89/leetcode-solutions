# 3954. Sum of Compatible Numbers in Range I

**Difficulty:** Easy · **Tags:** Dynamic Programming, Bit Manipulation, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/sum-of-compatible-numbers-in-range-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Add up all positive integers `x` that lie within distance `k` of `n` and share no set bit with `n`.

## Idea
The candidates are just the integers of `[max(1, n - k), n + k]`, at most `2k + 1` of them, and both conditions are cheap to test. With the small limits a direct scan is the clearest solution.

## Steps
1. Loop `x` from `max(1, n - k)` to `n + k`.
2. If `n & x == 0`, add `x` to the total.
3. Return the total.

## Complexity
- **Time:** O(k).
- **Space:** O(1).
