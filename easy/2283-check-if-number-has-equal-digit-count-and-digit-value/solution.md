# 2283. Check if Number Has Equal Digit Count and Digit Value

**Difficulty:** Easy · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/check-if-number-has-equal-digit-count-and-digit-value/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A digit string is "self-describing" when, for every position `i`, the digit written there equals the number of times the digit `i` occurs in the whole string. Decide whether a given string has this property.

## Idea

Count how often each digit 0-9 appears in one pass (a 10-slot array is enough), then compare the count of `i` with the digit stored at position `i` for every position. Digits that are larger than the string length can never have an index, so they only matter through the counts, which the comparison already covers.

## Steps

1. Build `freq[d]` = occurrences of digit `d` in `num`.
2. For each position `i`, if `freq[i]` differs from the digit `num[i]`, return false.
3. Return true.

## Complexity

- **Time:** O(n), two passes over the string.
- **Space:** O(1), a fixed array of 10 counters.
