# 389. Find the Difference

**Difficulty:** Easy · **Tags:** Hash Table, String, Bit Manipulation, Sorting · [Problem on LeetCode](https://leetcode.com/problems/find-the-difference/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A second string is the first one shuffled with one extra letter inserted somewhere. Return that extra letter.

## Idea

XOR every character code of both strings together. Each letter of `s` also appears in `t`, so its two copies cancel (`a ^ a = 0`), and only the code of the extra letter survives. This works even when the extra letter is a duplicate of an existing one.

## Steps

1. Start with `x = 0`.
2. XOR in the code of every character of `s`, then of every character of `t`.
3. Return the character whose code is `x`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
