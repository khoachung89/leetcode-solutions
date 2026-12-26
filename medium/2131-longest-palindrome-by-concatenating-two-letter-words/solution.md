# 2131. Longest Palindrome by Concatenating Two Letter Words

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Greedy, Counting · [Problem on LeetCode](https://leetcode.com/problems/longest-palindrome-by-concatenating-two-letter-words/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given many two-letter words, pick some of them (each at most once) and concatenate them in any order to form a palindrome. Return the length of the longest palindrome possible (0 if none).

## Idea

In a palindrome built from two-letter blocks, the block at position i from the left must be the reverse of the block at position i from the right. So blocks come in mirror pairs: a word `xy` pairs with a word `yx`. Words with two equal letters (`aa`) pair with another copy of themselves, and one single such word can also sit alone in the exact middle. Counting is all we need.

## Steps

1. Count every word.
2. For a word `xy` with `x < y`, add `4 * min(count[xy], count[yx])` (each pair adds four letters). Handling only `x < y` avoids counting a pair twice.
3. For a word `xx`, add `4 * (count // 2)`; if the count is odd, remember that a center is available.
4. Add 2 if any center is available (only one word fits in the middle).

## Complexity

- **Time:** O(n) for n words.
- **Space:** O(min(n, 26^2)) for the counts.
