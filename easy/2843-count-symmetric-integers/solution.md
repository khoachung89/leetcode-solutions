# 2843. Count Symmetric Integers

**Difficulty:** Easy · **Tags:** Math, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/count-symmetric-integers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the integers in a closed range that have an even number of digits and whose first half of digits adds up to the same total as the second half.

## Idea

The range is small (at most 10^4 numbers), so checking each number directly is fast enough. Numbers with an odd digit count are skipped at once; for the others we compare the digit sums of the two halves.

## Steps

1. For every `x` from `low` to `high`, write it as a decimal string `s`.
2. Skip it if `s` has odd length.
3. Add up the digit differences `s[i] - s[i + half]` over the first half; if the total is 0, count `x`.
4. Return the count.

## Complexity

- **Time:** O((high - low + 1) * d), where `d <= 5` is the number of digits.
- **Space:** O(d) for the string.
