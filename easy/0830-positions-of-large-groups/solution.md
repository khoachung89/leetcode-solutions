# 830. Positions of Large Groups

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/positions-of-large-groups/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string splits into maximal runs of the same letter. Return the start and end index of every run that is at least three letters long, in order of position.

## Idea

Walk the string once and remember where the current run started. A run ends where the letter changes or the string ends; at that moment its length is known, so we keep it if it is long enough. Scanning left to right already gives the runs in the required order.

## Steps

1. Set `start = 0`.
2. For `i` from 1 to `n` (inclusive): if `i == n` or `s[i] != s[start]`, the run `[start, i - 1]` has just ended.
3. If its length `i - start` is at least 3, add `[start, i - 1]` to the answer.
4. Set `start = i` and continue.

## Complexity

- **Time:** O(n).
- **Space:** O(1) besides the output.
