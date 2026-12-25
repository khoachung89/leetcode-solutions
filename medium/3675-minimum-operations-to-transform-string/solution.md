# 3675. Minimum Operations to Transform String

**Difficulty:** Medium · **Tags:** String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-transform-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation chooses a letter and moves every occurrence of it one step forward in the alphabet, with `'z'` wrapping to `'a'`. Find the fewest operations that turn the whole lowercase string into `'a'`s.

## Idea

A letter `c` (not `'a'`) needs `26 - (c - 'a')` steps to wrap round to `'a'`, and no letter ever moves backwards, so the smallest non-`'a'` letter needs at least that many operations. That many is also enough: push the smallest letter forward one step at a time; whenever it lands on a larger letter of the string, the two merge, and from then on one operation moves both. So the larger letters ride along for free and the answer is the distance of the smallest non-`'a'` letter, or 0 if there is none.

## Steps

1. For every character other than `'a'`, compute `26 - (ch - 'a')`.
2. Return the maximum of these values, or 0 if the string is all `'a'`s.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
