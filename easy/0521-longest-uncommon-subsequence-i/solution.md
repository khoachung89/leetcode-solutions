# 521. Longest Uncommon Subsequence I

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/longest-uncommon-subsequence-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given two strings, find the length of the longest string that is a subsequence of exactly one of them, or -1 if no such string exists.

## Idea

The best candidate is always a whole string, because a whole string is the longest subsequence it has.

- If the strings are equal, every subsequence of one is a subsequence of the other, so the answer is -1.
- If they differ and one is longer, the longer one cannot fit inside the shorter one, so its length is the answer.
- If they differ but have the same length, neither can be a subsequence of the other (a subsequence of the same length is the string itself), so that common length is the answer.

## Steps

1. If `a == b`, return -1.
2. Otherwise return `max(len(a), len(b))`.

## Complexity

- **Time:** O(n) for the string comparison.
- **Space:** O(1).
