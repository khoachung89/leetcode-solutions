# 3498. Reverse Degree of a String

**Difficulty:** Easy · **Tags:** String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/reverse-degree-of-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Give every letter a value counted from the end of the alphabet (`a` = 26 down to `z` = 1), multiply each character's value by its 1-based position in the string, and return the total.

## Idea

Just compute it: the reversed value of character `c` is `26 - (c - 'a')`. One pass accumulates the weighted sum.

## Steps

1. For each index `i`, add `(26 - (s[i] - 'a')) * (i + 1)`.
2. Return the total.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
