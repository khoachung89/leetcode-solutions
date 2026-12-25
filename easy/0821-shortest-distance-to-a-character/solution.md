# 821. Shortest Distance to a Character

**Difficulty:** Easy · **Tags:** Array, Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/shortest-distance-to-a-character/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every position of a string, report how far it is to the closest occurrence of a given character (which appears at least once).

## Idea

The closest occurrence of `c` is either the nearest one on the left or the nearest one on the right. One pass from left to right can track the last `c` seen and record the distance to it; a pass from right to left does the same for the right side and keeps the smaller value. Before the first `c` is met, use a far-away sentinel position so the distance is large and the other pass wins.

Computing both sides separately avoids the O(n * k) approach of comparing every position with every occurrence.

## Steps

1. Left pass: `last = -n`; at each `i`, if `s[i] == c` set `last = i`; store `i - last`.
2. Right pass: `last = 2n`; at each `i` from the end, if `s[i] == c` set `last = i`; store `min(answer[i], last - i)`.
3. Return the array.

## Complexity

- **Time:** O(n), two linear passes.
- **Space:** O(1) besides the output array.
