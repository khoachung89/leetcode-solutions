# 1897. Redistribute Characters to Make All Strings Equal

**Difficulty:** Easy · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/redistribute-characters-to-make-all-strings-equal/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We may move any character from one string to any position of another string, as often as we like. Decide whether all the strings can be made identical.

## Idea

Moves can place any character anywhere, so order does not matter: only how many of each letter exist overall. All strings end up equal exactly when every letter can be shared out evenly, that is, when each letter's total count is divisible by the number of strings.

## Steps

1. Count each of the 26 letters over all strings.
2. Return true if every count is a multiple of the number of strings, else false.

## Complexity

- **Time:** O(L), where L is the total length of all strings.
- **Space:** O(1), a fixed array of 26 counters.
