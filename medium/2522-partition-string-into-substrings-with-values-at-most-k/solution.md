# 2522. Partition String Into Substrings With Values at Most K

**Difficulty:** Medium · **Tags:** String, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/partition-string-into-substrings-with-values-at-most-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut a string of digits `1`-`9` into contiguous pieces so that every piece, read as a number, is at most `k`. Return the fewest pieces, or `-1` if no cutting works.

## Idea

Cutting is impossible only when some single digit already exceeds `k`. Otherwise, grow each piece greedily: append the next digit while the value stays within `k`, and start a new piece when it would not. Greedy is optimal because a longer first piece never hurts the rest: its leftover suffix is a suffix of what a shorter first piece would leave, and any valid cutting of a longer string restricted to its suffix stays valid (dropping leading digits only shrinks a piece's value).

The running value stays at most `k`, so `value * 10 + digit` is below `10^10 + 9`; use 64-bit integers in typed languages.

## Steps

1. Start with one piece and value 0.
2. For each digit `d`: if `d > k`, return -1. If `value * 10 + d > k`, start a new piece with value `d`; otherwise extend: `value = value * 10 + d`.
3. Return the number of pieces.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
