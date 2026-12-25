# 2800. Shortest String That Contains Three Strings

**Difficulty:** Medium · **Tags:** String, Greedy, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/shortest-string-that-contains-three-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build the shortest string that has each of three given strings as a substring; among all shortest ones return the lexicographically smallest.

## Idea

In any answer, each of the three strings starts somewhere, so they appear in some order of starting positions; there are only 3! = 6 orders. For a fixed order, glue the strings together greedily: when adding `t` to a built string `s`, keep `s` if it already contains `t`; otherwise overlap the longest suffix of `s` that equals a prefix of `t`, and append the rest of `t`. Taking the largest overlap at each step gives the shortest result for that order, and the shortest over all six orders, with ties broken by comparing the strings, is the answer.

## Steps

1. `merge(s, t)`: return `s` if `t` is inside `s`; otherwise for `k` from `min(|s|, |t|)` down to 1, if `s` ends with `t[:k]`, return `s + t[k:]`; else return `s + t`.
2. For each of the 6 orders `(x, y, z)`, compute `merge(merge(x, y), z)`.
3. Keep the candidate with the smallest `(length, string)` pair and return it.

## Complexity

- **Time:** O(L^2) per merge with the naive suffix check (L is the total length, at most 300), times 6 orders: tiny.
- **Space:** O(L) for the candidates.
