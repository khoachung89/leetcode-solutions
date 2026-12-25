# 4104. Count Valid Substrings II

**Difficulty:** Medium · **Tags:** Hash Table, String, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/count-valid-substrings-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Count the substrings of a string over `a`, `b`, `c` that do not contain `"abc"` as a (not necessarily contiguous) subsequence.

## Idea
For a right end `r`, being bad is monotone in the start: if `s[l..r]` contains the subsequence, so does every longer substring. So we need the largest start `L(r)` that still contains it; then `r - L(r)` substrings ending at `r` are good. Greedily, the latest possible `a` of an `a-b-c` chain is found by taking the latest `c`, the latest `b` before it and the latest `a` before that. Maintain it on the fly: `lastA` is the latest `a`; at a `b`, the best `ab` start becomes `lastA`; at a `c`, the best `abc` start becomes the current `ab` start.

## Steps
1. Keep `lastA = ab = abc = -1`.
2. At `a`: `lastA = r`. At `b`: `ab = lastA`. At `c`: `abc = ab`.
3. Add `r - abc` to the total (64-bit).

## Complexity
- **Time:** O(n).
- **Space:** O(1).
