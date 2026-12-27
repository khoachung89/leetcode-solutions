# 2748. Number of Beautiful Pairs

**Difficulty:** Easy · **Tags:** Array, Hash Table, Math, Counting, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/number-of-beautiful-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count index pairs `i < j` where the leading digit of `nums[i]` and the trailing digit of `nums[j]` share no common factor larger than 1.

## Idea

A pair only depends on two digits, each from 1 to 9 (the trailing digit is never 0 here). So instead of comparing all pairs, walk left to right and keep how many earlier numbers start with each digit. For the current number, add the counts of all leading digits that are coprime with its last digit, then record its own leading digit.

## Steps

1. `first[d]` = number of earlier elements whose leading digit is `d`.
2. For each `x`: with `last = x % 10`, add `first[d]` for every `d` in 1..9 with `gcd(d, last) == 1`.
3. Strip digits of `x` until one is left and increase `first` for it.

## Complexity

- **Time:** O(n · (9 + log x)), effectively linear.
- **Space:** O(1).
