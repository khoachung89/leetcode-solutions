# 1399. Count Largest Group

**Difficulty:** Easy · **Tags:** Hash Table, Math, Counting · [Problem on LeetCode](https://leetcode.com/problems/count-largest-group/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Put each integer from 1 to `n` into a group according to the sum of its decimal digits. Return how many groups share the largest group size.

## Idea

The group key is the digit sum, and for numbers up to 10^4 it is at most `9 * 4 = 36`. So a counting array of 37 slots replaces a hash map. Compute each digit sum, increment its slot, then find the maximum slot value and count how many slots reach it (empty slots have size 0 and never match, since at least one group is non-empty).

## Steps

1. `size = [0] * 37`.
2. For `x` in `1..n`: add its digit sum's slot.
3. `largest = max(size)`; return the number of slots equal to `largest`.

## Complexity

- **Time:** O(n log n) in the strict sense (digits per number), effectively O(n).
- **Space:** O(1), a fixed array of 37 counters.
