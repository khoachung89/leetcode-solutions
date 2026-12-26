# 2044. Count Number of Maximum Bitwise-OR Subsets

**Difficulty:** Medium · **Tags:** Array, Backtracking, Bit Manipulation, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/count-number-of-maximum-bitwise-or-subsets/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all non-empty subsets of a small array of positive integers (subsets are told apart by index, not by value), find the largest bitwise OR any subset can reach and count how many subsets reach it.

## Idea

OR never loses bits, so adding elements can only grow the result: the maximum is simply the OR of the whole array. What remains is counting subsets with that OR. With at most 16 elements, a DFS that decides "take or skip" for each index visits at most 2^16 leaves. One shortcut makes it faster in practice: once the running OR already equals the target, every choice for the remaining `r` elements keeps it there, so that branch contributes `2^r` at once.

## Steps

1. `target` = OR of all elements.
2. `dfs(i, current)`:
   - if `current == target`, return `2^(n - i)`;
   - if `i == n`, return 0;
   - otherwise return `dfs(i + 1, current | nums[i]) + dfs(i + 1, current)`.
3. Return `dfs(0, 0)` (the empty subset has OR 0, which is never the positive target).

## Complexity

- **Time:** O(2^n) in the worst case, n <= 16.
- **Space:** O(n) recursion depth.
