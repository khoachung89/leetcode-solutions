# 2042. Check if Numbers Are Ascending in a Sentence

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/check-if-numbers-are-ascending-in-a-sentence/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A sentence is made of space-separated tokens, each either a lowercase word or a positive number without leading zeros. Decide whether the numbers, read from left to right, form a strictly increasing sequence.

## Idea

Only the numbers matter, and each one only needs to be compared with the number right before it. Split on spaces, recognise a number by its first character being a digit, and keep the last number seen (starting below every possible value).

## Steps

1. `prev = -1`.
2. For each token: if it starts with a digit, parse it; if it is `<= prev`, return false; otherwise set `prev` to it.
3. Return true.

## Complexity

- **Time:** O(n) for the length of the sentence.
- **Space:** O(n) for the split tokens (O(1) with a manual scan).
