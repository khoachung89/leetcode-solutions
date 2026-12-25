# 344. Reverse String

**Difficulty:** Easy · **Tags:** Two Pointers, String · [Problem on LeetCode](https://leetcode.com/problems/reverse-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Reverse an array of characters in place, using only O(1) extra memory. Nothing is returned.

## Idea

After reversal, position `i` holds what was at position `n - 1 - i`. These positions come in mirror pairs, so swap each pair once: one pointer starts at the front, one at the back, and they move toward each other until they meet. A middle character of an odd-length array stays where it is.

## Steps

1. Set `i = 0`, `j = n - 1`.
2. While `i < j`: swap `s[i]` and `s[j]`, then move `i` right and `j` left.

## Complexity

- **Time:** O(n), about n/2 swaps.
- **Space:** O(1).
