# 1347. Minimum Number of Steps to Make Two Strings Anagram

**Difficulty:** Medium · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-steps-to-make-two-strings-anagram/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two lowercase strings have the same length. One step replaces a single character of `t` with any letter. Find the fewest steps to make `t` an anagram of `s`.

## Idea

Only the letter counts matter. For each letter, `count_s - count_t` is how many of it `t` is missing (when positive) or has in excess (when negative). Because the lengths are equal, the total shortfall equals the total excess, and each replacement turns one excess letter into one missing letter. So the answer is the sum of the positive differences, and no fewer steps can work since each step fixes at most one missing letter.

## Steps

1. Keep 26 counters.
2. Add 1 for each letter of `s` and subtract 1 for each letter of `t`.
3. Return the sum of the positive counters.

## Complexity

- **Time:** O(n).
- **Space:** O(1), 26 counters.
