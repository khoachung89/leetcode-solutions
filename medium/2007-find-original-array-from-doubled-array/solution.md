# 2007. Find Original Array From Doubled Array

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/find-original-array-from-doubled-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Someone took an array, appended twice each of its values, and shuffled the result. Given the shuffled array, recover the original values (in any order), or return an empty array if the input cannot have been made that way.

## Idea

Look at the smallest value still unmatched. Nothing smaller is left whose double it could be, so it must belong to the original array, and its partner must be exactly twice it. Processing distinct values from smallest to largest with a counter therefore makes every choice forced: each copy of `x` consumes one copy of `2x`. If there are not enough copies of `2x`, the input is invalid.

Zero is its own double, so zeros pair with each other: their count must be even and half of them are originals. An odd total length is invalid straight away.

## Steps

1. If the length is odd, return `[]`.
2. Count every value.
3. Walk the distinct values in increasing order. Skip a value whose count has dropped to 0.
4. For `0`: if its count is odd return `[]`, otherwise add `count / 2` zeros to the answer.
5. For `x > 0` with count `c`: if `2x` has fewer than `c` copies return `[]`; otherwise subtract `c` from the count of `2x` and add `c` copies of `x` to the answer.
6. Return the answer.

## Complexity

- **Time:** O(n log n), for sorting the distinct values; the rest is linear.
- **Space:** O(n) for the counter and the answer.

## Tests

The original values may be returned in any order, so the tests use the `unordered` judge mode; impossible inputs expect `[]`. Extra cases cover odd lengths, runs of zeros (even and odd counts), chains such as `2, 4, 8, 16` where a value is both a double and an original, and a shuffled array of 1000 values.
