# 2094. Finding 3-Digit Even Numbers

**Difficulty:** Easy · **Tags:** Array, Hash Table, Recursion, Sorting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/finding-3-digit-even-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

From a multiset of digits, list in increasing order every distinct three-digit even number (no leading zero) that can be built using each available digit at most as often as it appears.

## Idea

Arranging the digits can produce up to `n³` triples and many duplicates. It is much cheaper to go the other way: there are only 450 even numbers from 100 to 998. For each one, count how many of each digit it needs and compare with the counts we have. Walking the candidates in increasing order gives a sorted, duplicate-free answer for free.

## Steps

1. Count each digit in the input (`have[0..9]`).
2. For `num` = 100, 102, ..., 998: count its three digits into `need`; if `need[d] <= have[d]` for every `d`, add `num`.
3. Return the collected numbers.

## Complexity

- **Time:** O(n + 450 · 10), effectively O(n).
- **Space:** O(1) besides the output.
