# 2399. Check Distances Between Same Letters

**Difficulty:** Easy · **Tags:** Array, Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/check-distances-between-same-letters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every letter that appears in the string appears exactly twice. A table gives, for each letter of the alphabet, how many characters must stand between its two copies. Check that every letter present in the string matches its entry (letters that do not appear are ignored).

## Idea

The gap between the two copies of a letter is `second index - first index - 1`. Remembering the first index of each letter in a 26-slot array lets us compute the gap the moment we meet the second copy and compare it with the table at once.

## Steps

1. Fill `first[26]` with `-1`.
2. Walk the string. On a letter `c` at index `i`: if `first[c]` is `-1`, store `i`; otherwise compare `i - first[c] - 1` with `distance[c]` and return `false` on a mismatch.
3. Return `true` when the walk ends.

## Complexity

- **Time:** O(n).
- **Space:** O(1), a fixed 26-entry array.
