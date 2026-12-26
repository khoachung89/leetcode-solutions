# 2055. Plates Between Candles

**Difficulty:** Medium · **Tags:** Array, String, Binary Search, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/plates-between-candles/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string holds plates `*` and candles `|`. For each query range, count the plates in that range that have a candle somewhere to their left and somewhere to their right, both inside the range.

## Idea

Inside a range, the plates that count are exactly those between the leftmost candle and the rightmost candle of the range. So each query reduces to two lookups, "first candle at or after `left`" and "last candle at or before `right`", plus a prefix-sum difference to count plates between them. All three arrays are built once in O(n), so every query is O(1).

## Steps

1. Build `plates[i]` = number of plates in `s[0..i-1]`.
2. Build `left[i]` = index of the nearest candle at or before `i` (or -1), scanning left to right.
3. Build `right[i]` = index of the nearest candle at or after `i` (or n), scanning right to left.
4. For a query `[lo, hi]`: `a = right[lo]`, `b = left[hi]`. If `a < b` the answer is `plates[b] - plates[a]`, otherwise 0.

## Complexity

- **Time:** O(n + q) for n characters and q queries.
- **Space:** O(n) for the three arrays.
