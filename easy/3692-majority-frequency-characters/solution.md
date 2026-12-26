# 3692. Majority Frequency Characters

**Difficulty:** Easy · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/majority-frequency-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Group the letters of `s` by how many times each occurs. Return the letters of the group with the most letters; if two groups are equally large, prefer the group whose letters occur more often. Any order of the letters is accepted.

## Idea

Two levels of counting: first count each letter, then turn the counts around into a map from a count to the letters that have it. The winner is the group that is largest by `(number of letters, count)`, compared in that order.

## Steps

1. Count every letter.
2. Build `groups[count] = list of letters with that count`.
3. Pick the count with the most letters, breaking ties by the larger count.
4. Return that group's letters joined into a string (here in alphabetical order).

## Complexity

- **Time:** O(n + 26).
- **Space:** O(26).
