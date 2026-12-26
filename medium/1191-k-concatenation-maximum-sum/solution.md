# 1191. K-Concatenation Maximum Sum

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/k-concatenation-maximum-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Imagine the array written out `k` times in a row. Find the largest sum of a contiguous piece of that long array (the empty piece, worth 0, is allowed) and return it modulo 1,000,000,007.

## Idea

The long array is never built. A best piece is one of:

- inside one copy;
- a suffix of one copy followed by a prefix of the next (crossing one seam);
- a suffix, some whole copies, then a prefix: worth adding whole copies only when the array's total is positive, and then use all `k - 2` middle copies.

Kadane's algorithm on two copies covers the first two cases, and also gives the best `suffix + prefix`. So the answer is `kadane(arr + arr) + (k - 2) * total` when `total > 0` and `k >= 2`, plain `kadane(arr + arr)` otherwise, and `kadane(arr)` when `k = 1`. Take the modulo only at the end: the exact value fits easily in 64 bits (and in a JavaScript double).

## Steps

1. If `k == 1`, return Kadane on the array (minimum 0), modulo the prime.
2. Otherwise run Kadane over two copies (minimum 0).
3. If the total of the array is positive, add `(k - 2) * total`.
4. Return the result modulo 1,000,000,007.

## Complexity

- **Time:** O(n), two passes of Kadane plus one sum.
- **Space:** O(1).
