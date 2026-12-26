# 678. Valid Parenthesis String

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Stack, Greedy, Bracket Sequences · [Problem on LeetCode](https://leetcode.com/problems/valid-parenthesis-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string holds `(`, `)` and `*`, where each `*` may act as `(`, `)` or nothing. Decide whether some choice makes the string a balanced bracket sequence.

## Idea

A plain bracket string is balanced when the count of open brackets never goes negative and ends at zero. With wildcards, the count after each prefix is not one number but a range of possible values `[lo, hi]`. `(` moves both ends up, `)` moves both down, and `*` widens the range by one in each direction. If even `hi` drops below zero, too many `)` appeared and nothing can save it. A negative `lo` is never a choice we would keep, so we clamp it to zero. At the end, the string works if zero is still reachable, which means `lo == 0`.

## Steps

1. Start with `lo = hi = 0`.
2. For `(` add 1 to both; for `)` subtract 1 from both; for `*` subtract 1 from `lo` and add 1 to `hi`.
3. If `hi < 0`, return false. Then set `lo = max(lo, 0)`.
4. After the loop, return `lo == 0`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
