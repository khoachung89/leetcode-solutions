# 2351. First Letter to Appear Twice

**Difficulty:** Easy · **Tags:** Hash Table, String, Bit Manipulation, Counting · [Problem on LeetCode](https://leetcode.com/problems/first-letter-to-appear-twice/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Scan a lowercase string from the left and report the letter whose second occurrence comes earliest. Such a letter is guaranteed to exist.

## Idea

"Whose second occurrence comes first" is exactly the first position where we meet a letter we have already seen. So one left-to-right pass with a set of seen letters is enough. With only 26 possible letters, the set fits in the bits of one integer.

## Steps

1. Start with `seen = 0`.
2. For each character `c`, let `bit = 1 << (c - 'a')`.
   - If `seen & bit` is non-zero, return `c`.
   - Otherwise set `seen |= bit`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1), a single integer.
