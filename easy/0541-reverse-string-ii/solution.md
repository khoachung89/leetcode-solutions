# 541. Reverse String II

**Difficulty:** Easy · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/reverse-string-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cut the string into consecutive blocks of `2k` characters. In each block reverse only the first `k` characters and leave the rest. If the final piece is shorter than `k`, reverse all of it; if it has between `k` and `2k` characters, reverse just its first `k`.

## Idea

Both special rules for the tail are the same rule: "reverse the characters from `start` to `min(start + k, n) - 1`". So there is nothing special to handle; loop over block starts `0, 2k, 4k, ...` and reverse that clamped range with two pointers swapping toward the middle.

Strings are immutable in all four languages, so work on a character array and join it at the end.

## Steps

1. Turn `s` into a character array.
2. For `start = 0, 2k, 4k, ...` while `start < n`:
   - `i = start`, `j = min(start + k, n) - 1`; swap and move inward while `i < j`.
3. Join the array back into a string.

## Complexity

- **Time:** O(n), each character is touched at most once by a swap.
- **Space:** O(n) for the character array.
