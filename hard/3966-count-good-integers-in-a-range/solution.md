# 3966. Count Good Integers in a Range

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/count-good-integers-in-a-range/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the integers in `[l, r]` (up to `10^15`) whose neighbouring digits never differ by more than `k`.

## Idea
Use the standard **digit DP** pattern: `answer = count(r) - count(l - 1)`, where `count(x)` counts good integers in `[1, x]`.

Precompute `ways[len][d]`, the number of good digit strings of length `len` that start with digit `d`: `ways[1][d] = 1` and `ways[len][d]` sums `ways[len - 1][e]` over digits `e` with `|d - e| <= k`.

To count up to `x` with `L` digits:
- all good numbers with fewer digits: `ways[len][d]` for `len < L` and a non-zero first digit;
- numbers with `L` digits: walk the digits of `x` from the left. At position `i`, every smaller digit `d` (non-zero at the first position) that is compatible with the previous digit of `x` starts a free suffix of length `L - i`, adding `ways[L - i][d]`. Then continue with `x`'s own digit, stopping if it already breaks the rule. If the walk reaches the end, `x` itself is good and adds 1.

## Steps
1. Build `ways` for up to 16 digits.
2. Implement `count(x)` as described.
3. Return `count(r) - count(l - 1)`.

## Complexity
- **Time:** O(D * 10 * 10) with `D` = number of digits (at most 16).
- **Space:** O(D * 10).
