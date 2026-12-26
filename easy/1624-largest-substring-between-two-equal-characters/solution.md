# 1624. Largest Substring Between Two Equal Characters

**Difficulty:** Easy · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/largest-substring-between-two-equal-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Return the length of the longest stretch of characters lying strictly between two equal characters of the string, or -1 when no character repeats.

## Idea

For a fixed character, the longest stretch it can bound runs from its first occurrence to its last. So when we meet a character again at index `i`, the best gap it gives is `i - first - 1`, where `first` is where we saw it first. Remembering only the first index of every letter is enough.

## Steps

1. Keep `first[c] = -1` for every letter and `best = -1`.
2. Walk the string. If the letter at `i` was seen before, update `best` with `i - first[c] - 1`; otherwise record `first[c] = i`.
3. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(1), at most 26 entries.
