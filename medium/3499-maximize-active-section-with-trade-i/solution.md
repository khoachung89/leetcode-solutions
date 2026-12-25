# 3499. Maximize Active Section with Trade I

**Difficulty:** Medium · **Tags:** String, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/maximize-active-section-with-trade-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

In a binary string (imagine an extra `'1'` glued to each end), one optional trade first turns a block of `'1'`s that has `'0'`s on both sides into `'0'`s, then turns a block of `'0'`s that has `'1'`s on both sides into `'1'`s. Return the largest possible number of `'1'`s in the original string after at most one trade.

## Idea

The first half of a trade only makes sense if it merges zeros: erasing a `'1'` block that sits between two zero blocks of lengths `a` and `b` creates one zero block of length `a + (ones in between) + b`. Turning that whole block into `'1'`s gives back the erased ones and adds `a + b` new ones. Flipping some other zero block of length `d` instead gains only `d - c` (where `c` ones were erased), which is never better than `d` plus a neighbouring zero run.

So the answer is `count of '1' + max (a + b)` over two consecutive zero runs, or just the count of `'1'` when there are fewer than two zero runs. The imagined `'1'`s at the ends guarantee that every real `'1'` block between two zero runs is indeed surrounded by zeros.

## Steps

1. Count the `'1'`s.
2. Scan the runs; for every zero run, if there was a previous zero run, update the best gain with the sum of their lengths.
3. Return ones plus the best gain.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
