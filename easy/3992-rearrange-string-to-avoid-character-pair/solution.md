# 3992. Rearrange String to Avoid Character Pair

**Difficulty:** Easy · **Tags:** Two Pointers, String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/rearrange-string-to-avoid-character-pair/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Reorder the letters of `s` so that every copy of letter `y` comes before every copy of letter `x`. Any such ordering is accepted.

## Idea
Put all `y`s at the very front, all `x`s at the very end, and everything else in between. That is a permutation of `s` and clearly satisfies the rule. Letters that are absent cause no trouble: zero copies on either side.

Because many answers are valid, the tests check the property (the `respectsOrder` validator with order `y` then `x`) instead of one fixed string.

## Steps
1. Walk through `s`, sending each letter to one of three buffers: `y`, other, `x`.
2. Return the three buffers joined in that order.

## Complexity
- **Time:** O(n).
- **Space:** O(n) for the result.
