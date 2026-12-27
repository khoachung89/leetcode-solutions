# 2549. Count Distinct Numbers on Board

**Difficulty:** Easy · **Tags:** Array, Hash Table, Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/count-distinct-numbers-on-board/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A board starts with the number `n`. Every day, for each number `x` on it, every `i` in `1..n` with `x % i == 1` is added. After a very long time, how many different numbers are on the board?

## Idea

For any `x >= 3`, the number `x - 1` satisfies `x % (x - 1) == 1`, so `x - 1` is added. Starting from `n`, this chain adds `n - 1, n - 2, ..., 2`. The number 1 is never added (`x % 1` is 0) and 2 adds nothing new. So the board ends with `2..n`, which is `n - 1` numbers, except when `n = 1`, where only the 1 itself is there.

## Steps

1. If `n == 1`, return 1.
2. Otherwise return `n - 1`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
