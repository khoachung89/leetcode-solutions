# 2259. Remove Digit From Number to Maximize Result

**Difficulty:** Easy · **Tags:** String, Greedy, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/remove-digit-from-number-to-maximize-result/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A number is given as a string together with a digit that appears in it. Delete exactly one occurrence of that digit so that the remaining number is as large as possible, and return it as a string.

## Idea

All candidates have the same length, so the comparison is decided at the first position where they differ. Deleting the occurrence at `i` shifts `number[i + 1]` into position `i`.

- If `number[i + 1] > digit`, the result grows at position `i`, and nothing to its left changed. An earlier position of growth beats any later one, so the first such occurrence is the answer.
- If no occurrence is followed by a bigger digit, every deletion makes the number smaller (or equal) at the deleted spot. Deleting as far right as possible keeps the prefix intact for longest, so the last occurrence wins.

Trying all occurrences and comparing strings also works at this input size, but the greedy needs only one pass.

## Steps

1. Scan left to right, remembering the latest index holding `digit`.
2. Stop at the first such index whose next character is larger.
3. Remove the remembered index.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the output string.
