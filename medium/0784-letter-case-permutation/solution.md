# 784. Letter Case Permutation

**Difficulty:** Medium · **Tags:** String, Backtracking, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/letter-case-permutation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a string of letters and digits, list every string you can get by choosing, independently for each letter, lower or upper case. Any order is fine.

## Idea

Each letter is a binary choice and each digit is fixed, so there are `2^L` results for `L` letters. Build them left to right: keep the list of all prefixes so far; a digit appends itself to every prefix, a letter doubles the list by appending its lower-case and upper-case forms. This is backtracking unrolled into a breadth-first expansion; a recursive DFS or iterating over bit masks gives the same set.

## Steps

1. Start with the list `[""]`.
2. For each character: if it is a letter, replace each prefix `p` by `p + lower` and `p + upper`; otherwise append the character to each prefix.
3. Return the list.

## Complexity

- **Time:** O(2^L · n): there are up to `2^L` strings of length `n`.
- **Space:** O(2^L · n) for the output.
