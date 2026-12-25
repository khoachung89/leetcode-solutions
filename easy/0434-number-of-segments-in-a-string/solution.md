# 434. Number of Segments in a String

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/number-of-segments-in-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the maximal runs of non-space characters in a string (only the space character separates them).

## Idea

Every segment has exactly one first character: a non-space character that is either at index 0 or right after a space. Counting those starts counts the segments, with no splitting and no extra memory, and it handles leading, trailing and repeated spaces for free.

## Steps

1. Walk the string.
2. Add one whenever `s[i]` is not a space and (`i == 0` or `s[i-1]` is a space).
3. Return the count.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
