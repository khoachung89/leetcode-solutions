# 1876. Substrings of Size Three with Distinct Characters

**Difficulty:** Easy · **Tags:** Hash Table, String, Sliding Window, Counting · [Problem on LeetCode](https://leetcode.com/problems/substrings-of-size-three-with-distinct-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the windows of three consecutive characters in a string whose three characters are all different. Equal windows at different positions count separately.

## Idea

Slide a window of width three across the string. With only three characters inside, "all distinct" is just three pairwise comparisons, so no hash set is needed: each window is checked in constant time.

## Steps

1. For every end index `i` from 2 to `n - 1`, take `a = s[i-2]`, `b = s[i-1]`, `c = s[i]`.
2. If `a != b`, `b != c` and `a != c`, add one to the count.
3. Return the count (0 when the string is shorter than three).

## Complexity

- **Time:** O(n).
- **Space:** O(1).
