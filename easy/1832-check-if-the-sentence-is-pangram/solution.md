# 1832. Check if the Sentence Is Pangram

**Difficulty:** Easy · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/check-if-the-sentence-is-pangram/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether a string of lowercase letters uses every letter of the English alphabet at least once.

## Idea

Only presence matters, not counts, so a set of 26 flags is enough, and 26 flags fit in the bits of one integer. Set bit `c - 'a'` for each character; the string is a pangram exactly when all 26 low bits are set.

## Steps

1. Start with `seen = 0`.
2. For each character `ch`, do `seen |= 1 << (ch - 'a')`.
3. Return whether `seen == 2^26 - 1`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
