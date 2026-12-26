# 1239. Maximum Length of a Concatenated String with Unique Characters

**Difficulty:** Medium · **Tags:** Array, String, Backtracking, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/maximum-length-of-a-concatenated-string-with-unique-characters/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

From a list of lowercase words, choose some of them (keeping their order) so that the joined string never repeats a letter. Return the longest length such a string can have.

## Idea

Order does not change which letters are used, so this is a subset choice. With at most 16 words there are at most 65,536 subsets, and backtracking only explores the ones that stay valid. Represent each word by a 26-bit mask of its letters: a word that repeats a letter can never be used and is dropped, and two choices clash exactly when their masks share a bit (`a & b != 0`). The length of a valid joined string is the number of set bits in the union mask.

## Steps

1. Turn each word into a letter mask; skip words that contain a repeated letter.
2. Backtrack with `(i, used)`: record the popcount of `used`, then for each word `k >= i` whose mask does not overlap `used`, recurse on `(k + 1, used | mask[k])`.
3. Return the best popcount seen.

## Complexity

- **Time:** O(2^n) in the worst case for n words (n ≤ 16), each step O(1) with bit operations.
- **Space:** O(n) for the masks and the recursion depth.
