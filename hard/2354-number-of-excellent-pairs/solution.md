# 2354. Number of Excellent Pairs

**Difficulty:** Hard · **Tags:** Array, Hash Table, Binary Search, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/number-of-excellent-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the distinct ordered pairs `(a, b)` of values taken from the array (a value may be paired with itself) for which the set bits of `a OR b` plus the set bits of `a AND b` reach at least `k`.

## Idea

For every bit position, `a OR b` has a 1 there when at least one of the two does, and `a AND b` has a 1 when both do. Adding the two counts therefore counts a bit once when one number has it and twice when both have it, which is exactly `popcount(a) + popcount(b)`. The condition becomes `bits(a) + bits(b) >= k`.

Pairs are of distinct values, so drop duplicates first. Then only the bit count of each value matters: put the distinct values into 31 buckets by popcount (values fit in 30 bits). For every pair of buckets `(i, j)` with `i + j >= k`, all `cnt[i] * cnt[j]` ordered pairs qualify. Ordered pairs and `a == b` are both counted naturally by this product.

## Steps

1. Build `cnt[b]` = number of distinct values with exactly `b` set bits.
2. Sum `cnt[i] * cnt[j]` over all `i, j` with `i + j >= k`.

(Alternatively, sort the bit counts and use binary search or two pointers; the bucket version is simpler.)

## Complexity

- **Time:** O(n + 32²), essentially linear.
- **Space:** O(n) for the set of distinct values.
