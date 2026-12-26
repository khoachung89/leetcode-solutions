# 3707. Equal Score Substrings

**Difficulty:** Easy · **Tags:** String, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/equal-score-substrings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each letter is worth its position in the alphabet (`a` = 1, ..., `z` = 26). Decide whether the string can be cut into a non-empty left part and a non-empty right part whose letter sums are equal.

## Idea

The right part's sum is the total minus the left part's sum, so the two are equal exactly when the left sum is half of the total. Compute the total once, then grow the left part one letter at a time and check `2 * left == total`.

## Steps

1. Sum the values of all letters into `total`.
2. Walk the cut from after the first letter to before the last letter, adding the current letter to `left`.
3. Return `true` as soon as `2 * left == total`; otherwise `false`.

## Complexity

- **Time:** O(n)
- **Space:** O(1)
