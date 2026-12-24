# 1553. Minimum Number of Days to Eat N Oranges

**Difficulty:** Hard · **Tags:** Dynamic Programming, Memoization · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-days-to-eat-n-oranges/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each day you may eat one orange, or eat half of them when the count is even, or eat two thirds of them when the count is divisible by three. Return the fewest days needed to eat all `n` oranges.

## Idea

A DP over every count from `1` to `n` is far too big (`n` reaches two billion). The key observation: eating single oranges is only worth it to reach a count that can be halved or cut to a third. From `x`, reaching `x // 2` costs `x % 2` single days plus one halving day; reaching `x // 3` costs `x % 3` single days plus one division day. Long runs of single days are never better than mixing in a division, so

`f(x) = 1 + min(x % 2 + f(x // 2), x % 3 + f(x // 3))`, `f(0) = 0`, `f(1) = 1`.

The arguments reached are all of the form `n // (2^a 3^b)`, so only O(log^2 n) distinct states appear; memoise them.

## Steps

1. Define `go(x)`: return `x` when `x <= 1`.
2. Otherwise return `1 + min(x % 2 + go(x // 2), x % 3 + go(x // 3))`, caching the result.
3. Return `go(n)`.

## Complexity

- **Time:** O(log^2 n) states, O(1) work each.
- **Space:** O(log^2 n) for the memo and O(log n) recursion depth.
