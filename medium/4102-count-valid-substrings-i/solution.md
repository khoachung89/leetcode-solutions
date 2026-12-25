# 4102. Count Valid Substrings I

**Difficulty:** Medium · **Tags:** String, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/count-valid-substrings-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the substrings of a string over `a`, `b`, `c` that do not contain the block `"abc"`.

## Idea
Count by right end `r`. A substring ending at `r` is bad exactly when it fully contains some occurrence of `"abc"` that ends by `r`; the latest such occurrence, starting at `last`, decides it. Starts `last + 1 .. r` are all fine, so `r - last` substrings end at `r` (with `last = -1` when no block has ended yet).

## Steps
1. Set `last = -1`.
2. For each `r`, if `s[r-2..r] == "abc"`, set `last = r - 2`.
3. Add `r - last` to the total (64-bit).

## Complexity
- **Time:** O(n).
- **Space:** O(1).
