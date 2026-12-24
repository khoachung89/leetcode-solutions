# 70. Climbing Stairs

**Difficulty:** Easy · **Tags:** Math, Dynamic Programming, Memoization · [Problem on LeetCode](https://leetcode.com/problems/climbing-stairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A staircase has `n` steps and each move climbs either one or two of them. Count the different sequences of moves that end exactly on the top step.

## Idea

Look at the last move of any sequence. It was either a single step from step `n - 1` or a double step from step `n - 2`, and those two groups do not overlap. So

`ways(n) = ways(n - 1) + ways(n - 2)`, with `ways(0) = 1` (the empty sequence) and `ways(1) = 1`.

That is the Fibonacci sequence shifted by one. Plain recursion recomputes the same values exponentially many times; computing bottom-up (or memoising) makes each value cost O(1). Only the last two values are ever needed, so two variables replace the whole table.

```
n     : 0 1 2 3 4 5 6  ...
ways  : 1 1 2 3 5 8 13 ...
```

## Steps

1. `prev = 1` (step 0), `cur = 1` (step 1).
2. Repeat `n - 1` times: `prev, cur = cur, prev + cur`.
3. Return `cur`.

With `n` up to 45 the answer is 1,836,311,903, which still fits a signed 32-bit integer.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
