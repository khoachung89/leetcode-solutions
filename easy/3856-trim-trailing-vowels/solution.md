# 3856. Trim Trailing Vowels

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/trim-trailing-vowels/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Remove the vowels (`a`, `e`, `i`, `o`, `u`) that sit at the very end of a lowercase string, stopping at the last consonant. The result may be empty.

## Idea

Only the tail matters: walk backwards from the last character while it is a vowel. The first consonant met (or the start of the string) marks where the answer ends.

## Steps

1. `end = len(s)`.
2. While `end > 0` and `s[end - 1]` is a vowel, decrement `end`.
3. Return `s[0:end]`.

## Complexity

- **Time:** O(n).
- **Space:** O(1) besides the returned string.
