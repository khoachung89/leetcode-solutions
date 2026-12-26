# 2343. Query Kth Smallest Trimmed Number

**Difficulty:** Medium · **Tags:** Array, String, Divide and Conquer, Sorting, Heap (Priority Queue), Radix Sort, Quickselect · [Problem on LeetCode](https://leetcode.com/problems/query-kth-smallest-trimmed-number/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

All strings are digit strings of the same length. Each query keeps only the rightmost `trim` digits of every string and asks for the index of the `k`-th smallest of these trimmed numbers, with equal values ordered by original index.

## Idea

Because all trimmed strings have the same length, comparing them as numbers is the same as comparing them as strings, and leading zeros do not matter.

Sorting from scratch for each query works, but LSD (least significant digit first) radix sort gives every answer at once: start from the indices in their natural order and do a stable bucket pass on the last digit, then on the second to last, and so on. After the `t`-th pass the indices are sorted by their last `t` digits, and stability keeps equal values in index order, exactly the tie rule the queries want. Save the order after each pass; a query `(k, trim)` is then `orders[trim][k - 1]`.

## Steps

1. Let `order = [0, 1, ..., n-1]` and `orders = [order]`.
2. For each digit position from the last to the first, distribute `order` into 10 buckets by that digit (keeping order inside each bucket), concatenate them, and append the result to `orders`.
3. Answer each query `(k, trim)` with `orders[trim][k - 1]`.

## Complexity

- **Time:** O(L · n + q), with `L` the string length: one linear pass per digit.
- **Space:** O(L · n) to keep the order after every pass.
