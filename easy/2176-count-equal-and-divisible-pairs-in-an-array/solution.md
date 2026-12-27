# 2176. Count Equal and Divisible Pairs in an Array

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/count-equal-and-divisible-pairs-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count index pairs `i < j` whose values are equal and whose index product `i * j` is a multiple of `k`.

## Idea

The array is short (at most 100 items), so checking all pairs, about 5,000 of them, is the simplest correct approach. Each check is two constant-time tests. A faster method exists (group indexes by value and count pairs through divisors of `k`), but it adds complexity with no benefit at this size.

## Steps

1. Loop over `i`, and over `j > i`.
2. Count the pair when `nums[i] == nums[j]` and `(i * j) % k == 0`.
3. Return the count.

Note that index 0 makes every product zero, so it pairs with every later equal value.

## Complexity

- **Time:** O(n^2).
- **Space:** O(1).
