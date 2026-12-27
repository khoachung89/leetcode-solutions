# 1816. Truncate Sentence

**Difficulty:** Easy · **Tags:** Array, String · [Problem on LeetCode](https://leetcode.com/problems/truncate-sentence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A sentence is made of words separated by single spaces. Keep only its first `k` words.

## Idea
Words are separated by exactly one space, so the first `k` words end just before the `k`-th space. If there are fewer than `k` spaces, the whole sentence is kept.

## Steps
1. Scan the string, counting spaces.
2. When the count reaches `k`, return the prefix before that space.
3. If the scan ends first, return the whole string.

## Complexity
- **Time:** O(n), one scan of the string.
- **Space:** O(1) besides the returned string.
