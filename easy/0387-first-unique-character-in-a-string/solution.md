# 387. First Unique Character in a String

**Difficulty:** Easy · **Tags:** Hash Table, String, Queue, Counting · [Problem on LeetCode](https://leetcode.com/problems/first-unique-character-in-a-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the position of the leftmost letter that occurs exactly once in a lowercase string, or `-1` if every letter repeats.

## Idea

Whether a letter is unique depends on the whole string, so first count every letter, then walk the string again and stop at the first position whose letter has count 1.

## Steps

1. Count each of the 26 letters in one pass.
2. Walk the string from the left; return the first index `i` with `count[s[i]] == 1`.
3. If none is found, return `-1`.

## Complexity

- **Time:** O(n), two linear passes.
- **Space:** O(1), a fixed array of 26 counters.
