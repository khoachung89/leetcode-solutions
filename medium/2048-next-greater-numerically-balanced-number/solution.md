# 2048. Next Greater Numerically Balanced Number

**Difficulty:** Medium · **Tags:** Hash Table, Math, Backtracking, Counting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/next-greater-numerically-balanced-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Call a number balanced when each digit `d` that occurs in it occurs exactly `d` times (so `0` can never occur). Given `n`, return the smallest balanced number strictly greater than `n`.

## Idea

Balanced numbers are rare but not too sparse in the range that matters. Since `n` is at most `10^6`, the answer is never larger than `1224444`, the smallest balanced number with seven digits. So simply testing `n + 1`, `n + 2`, ... is enough: the widest gap below that bound lies between `666666` and `1224444`, about 560 thousand candidates, each with a 10-slot digit count. That is well within limits and far simpler than generating balanced numbers by backtracking (which is the alternative when the bound is larger: pick a set of digits whose values sum to the length, then build permutations in increasing order).

## Steps

1. `x = n + 1`.
2. While `x` is not balanced, increase it. To test: count the digits of `x`; it is balanced when every count is either 0 or equal to its digit.
3. Return `x`.

## Complexity

- **Time:** O(A * D) where A (at most about 5.6 * 10^5) is the gap to the answer and D = 7 digits.
- **Space:** O(1).
