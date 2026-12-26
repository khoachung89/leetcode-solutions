# 3456. Find Special Substring of Length K

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/find-special-substring-of-length-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether `s` has a block of exactly `k` copies of one character whose neighbours (when they exist) are different characters.

## Idea

Such a block cannot be extended on either side, so it is a whole **maximal run** of equal characters. The question becomes: does any maximal run have length exactly `k`?

## Steps

1. Walk `s` run by run: from `i`, move `j` while `s[j] == s[i]`.
2. If `j - i == k`, return `true`.
3. Continue from `j`; return `false` at the end.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
