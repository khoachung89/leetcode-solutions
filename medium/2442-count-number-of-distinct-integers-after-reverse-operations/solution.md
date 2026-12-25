# 2442. Count Number of Distinct Integers After Reverse Operations

**Difficulty:** Medium · **Tags:** Array, Hash Table, Math, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-number-of-distinct-integers-after-reverse-operations/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every number in the array, append its decimal reversal (leading zeros dropped) to the end. Count how many distinct values the extended array holds.

## Idea

Only the set of values matters, not the extended array itself. Start a hash set with the original numbers, then add the reversal of each original number (computed with `r = r * 10 + x % 10`, which drops leading zeros naturally). The set size is the answer. Reversals are taken only from the original numbers, so iterate over the input, not over the growing set.

## Steps

1. Put all values of `nums` into a set.
2. For each original `x`, compute its digit reversal and add it to the set.
3. Return the size of the set.

## Complexity

- **Time:** O(n · d), where `d <= 7` is the number of digits.
- **Space:** O(n).
