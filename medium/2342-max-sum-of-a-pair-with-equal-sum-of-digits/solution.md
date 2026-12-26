# 2342. Max Sum of a Pair With Equal Sum of Digits

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/max-sum-of-a-pair-with-equal-sum-of-digits/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among all pairs of different positions whose numbers have the same digit sum, find the largest possible sum of the two numbers, or `-1` if no such pair exists.

## Idea

Group the numbers by digit sum. Inside one group the best pair is simply its two largest values. We do not even need the groups: walk the array once and keep, for each digit sum, the largest value seen so far. When a new number `x` arrives with digit sum `s`, the best partner for it among earlier numbers is that stored maximum, so `best[s] + x` is a candidate; then update `best[s]`. Every pair is considered when its later element arrives, so the two largest of each group are found.

A number below `10^9` has a digit sum of at most 81, so a plain array of 82 slots works as the map.

## Steps

1. Keep `best` from digit sum to the largest value seen, and `ans = -1`.
2. For each `x`, compute its digit sum `s`.
3. If `s` has a stored value, update `ans` with `best[s] + x`.
4. Store `max(best[s], x)`.
5. Return `ans`.

## Complexity

- **Time:** O(n · d) where `d` is the number of digits (at most 10).
- **Space:** O(1): at most 82 digit sums.
