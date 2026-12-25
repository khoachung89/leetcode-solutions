# 2829. Determine the Minimum Sum of a k-avoiding Array

**Difficulty:** Medium · **Tags:** Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/determine-the-minimum-sum-of-a-k-avoiding-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build `n` distinct positive integers such that no two of them add up to `k`, and return the smallest possible total.

## Idea

Values below `k` come in forbidden pairs `(x, k - x)`; from each pair we may keep at most one, and keeping the smaller one is always better. So the cheapest safe values below `k` are `1, 2, ..., floor(k / 2)` (when `k` is even, `k / 2` pairs only with itself, which is fine because values are distinct). Every value `>= k` is safe, because its partner would be zero or negative. So take `m = min(n, k / 2)` values `1..m`, then the remaining `n - m` values `k, k + 1, ...`. Both parts are arithmetic series.

## Steps

1. `m = min(n, k // 2)`, `rest = n - m`.
2. Return `m(m+1)/2 + rest·k + rest(rest-1)/2`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
