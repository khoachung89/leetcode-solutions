# 1528. Shuffle String

**Difficulty:** Easy · **Tags:** Array, String · [Problem on LeetCode](https://leetcode.com/problems/shuffle-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Each character of `s` comes with the position it should occupy in the result (`indices` is a permutation). Build the rearranged string.

## Idea
The array tells us where every character goes, not which character comes from where, so scatter: allocate an empty buffer of the same length and drop `s[k]` into slot `indices[k]`. Strings are immutable in most languages, so a character buffer joined at the end avoids quadratic copying.

## Steps
1. Create a buffer of `len(s)` empty slots.
2. For each `k`, set `buffer[indices[k]] = s[k]`.
3. Join the buffer into a string and return it.

## Complexity
- **Time:** O(n).
- **Space:** O(n) for the buffer (the output itself).
