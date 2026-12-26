# 1512. Number of Good Pairs

**Difficulty:** Easy · **Tags:** Array, Hash Table, Math, Counting · [Problem on LeetCode](https://leetcode.com/problems/number-of-good-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the index pairs `i < j` whose two values are equal.

## Idea

When we reach a value `x`, it forms a good pair with every earlier occurrence of `x`, and with nothing else as the right end. So keeping a count per value of what we have already passed gives the answer in one pass. (Equivalently, a value occurring `c` times contributes `c * (c - 1) / 2` pairs.)

## Steps

1. Keep a map from value to the number of times it has appeared so far.
2. For each element `x`, add its current count to the answer, then increase the count.
3. Return the total.

## Complexity

- **Time:** O(n).
- **Space:** O(k) for the map, where `k` is the number of distinct values.
