# 3152. Special Array II

**Difficulty:** Medium · **Tags:** Array, Binary Search, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/special-array-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A stretch of an array is "special" when every two neighbours in it have different parity. For each query range `[from, to]`, report whether that subarray is special.

## Idea

A range fails exactly when it contains a "bad" neighbour pair: indexes `j - 1, j` with the same parity, where both lie inside the range, i.e. `from < j <= to`. Count bad pairs with a prefix array `bad[i]` = number of bad `j` in `1..i`. The range is special iff `bad[to] - bad[from] == 0`. Note the subtraction uses `bad[from]`, not `bad[from - 1]`: the pair ending at `from` reaches outside the range.

## Steps

1. `bad[0] = 0`; for `i >= 1`, `bad[i] = bad[i - 1] + 1` if `nums[i]` and `nums[i - 1]` share parity (`(a ^ b) & 1 == 0`), else `bad[i - 1]`.
2. For each query answer `bad[to] == bad[from]`.

## Complexity

- **Time:** O(n + q).
- **Space:** O(n) for the prefix array.
