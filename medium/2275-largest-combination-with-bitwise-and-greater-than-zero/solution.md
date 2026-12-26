# 2275. Largest Combination With Bitwise AND Greater Than Zero

**Difficulty:** Medium · **Tags:** Array, Hash Table, Bit Manipulation, Counting · [Problem on LeetCode](https://leetcode.com/problems/largest-combination-with-bitwise-and-greater-than-zero/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick as many of the given positive integers as possible so that the bitwise AND of all picked numbers is still non-zero; return that largest group size.

## Idea

An AND is non-zero exactly when at least one bit position is 1 in every chosen number. So every valid group lives inside "the numbers that have bit `k` set" for some `k`, and conversely that whole set is a valid group. The best group is therefore the largest of these sets: count, for each bit position, how many numbers have it set, and take the maximum. There is no need to look at subsets at all.

## Steps

1. For each bit position `k` from 0 to 23 (values are below 2^24):
2. Count the numbers with bit `k` set.
3. Return the largest count.

## Complexity

- **Time:** O(24 · n).
- **Space:** O(1).
