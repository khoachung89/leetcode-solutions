# 4106. Find Mismatched Segments Between Two Strings

**Difficulty:** Medium · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/find-mismatched-segments-between-two-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Two strings of equal length are compared position by position. Every longest stretch of positions where the two characters differ is reported, left to right, as the pair of pieces cut from each string.

## Idea
This is "split an array into maximal runs" with the run condition `s1[i] != s2[i]`. Walk once; whenever a differing position starts a run, extend it while the characters keep differing, record the two slices, and jump past the run.

## Steps
1. Start at `i = 0`.
2. If `s1[i] == s2[i]`, move on.
3. Otherwise set `j = i` and advance `j` while `s1[j] != s2[j]`.
4. Record `[s1[i..j-1], s2[i..j-1]]` and continue from `j`.

## Complexity
- **Time:** O(n), every index is visited once (plus the output slices, also O(n) in total).
- **Space:** O(n) for the output.
