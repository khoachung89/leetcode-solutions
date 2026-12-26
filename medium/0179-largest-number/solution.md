# 179. Largest Number

**Difficulty:** Medium · **Tags:** Array, String, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/largest-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Arrange a list of non-negative integers so that writing them one after another gives the largest possible number, and return that number as a string.

## Idea

Sorting the numbers by value or as plain strings fails (`3` vs `30`, `12` vs `121`). The right question is local: for two pieces `a` and `b`, which order is better when they sit next to each other? Compare the two strings `a + b` and `b + a` (same length, so string comparison is numeric comparison) and put first the one that wins. This rule is a valid ordering (it is transitive), and with it no swap of neighbours can improve the result, so the sorted order is optimal.

## Steps

1. Convert every number to a string.
2. Sort with the comparator: `a` before `b` if `a + b > b + a`.
3. If the first string is `"0"`, every piece is zero; return `"0"` instead of `"00..."`.
4. Otherwise join the strings.

## Complexity

- **Time:** O(n log n · L), where L is the longest number's digit count (each comparison builds strings of length up to 2L).
- **Space:** O(n · L) for the strings.
