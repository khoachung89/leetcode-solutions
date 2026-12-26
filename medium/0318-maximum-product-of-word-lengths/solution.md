# 318. Maximum Product of Word Lengths

**Difficulty:** Medium · **Tags:** Array, String, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/maximum-product-of-word-lengths/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all pairs of words in a list that have no letter in common, find the largest value of (length of one) × (length of the other); return 0 if no such pair exists.

## Idea

Trying every pair is unavoidable in the simple approach, so the cost lies in the "share a letter?" test. Since only the *set* of letters matters and there are 26 lowercase letters, each word can be summarised by a 26-bit mask with bit `k` set when letter `k` occurs. Two words are disjoint exactly when the bitwise AND of their masks is 0, which is a single machine operation instead of a string comparison.

## Steps

1. For each word build `mask |= 1 << (ch - 'a')` over its letters.
2. For every pair `i < j`: if `masks[i] & masks[j] == 0`, update the best product with `len(words[i]) * len(words[j])`.
3. Return the best product (0 if none).

Optional refinement: keep only the longest word for each distinct mask, which shrinks the pair loop when many words share a letter set.

## Complexity

- **Time:** O(L + n²), where L is the total number of letters.
- **Space:** O(n) for the masks.
