# 1481. Least Number of Unique Integers after K Removals

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/least-number-of-unique-integers-after-k-removals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Delete exactly `k` elements from an integer array so that as few distinct values as possible remain, and return that number of distinct values.

## Idea

A distinct value disappears only when all of its copies are deleted, and deleting part of a value's copies helps nothing. Each removed value costs its frequency, and every removal counts the same, so spend the budget on the cheapest values first: sort the frequencies ascending and erase values while the budget covers them. Leftover deletions can be spent on partial copies without changing the count.

## Steps

1. Count how often each value occurs.
2. Sort the counts in increasing order.
3. Walk the counts: while `k >= f`, subtract `f` from `k` and drop one distinct value; stop at the first count that does not fit.
4. Return the number of values left.

## Complexity

- **Time:** O(n log n) for sorting the counts (O(n) with counting sort on frequencies).
- **Space:** O(n) for the counts.
