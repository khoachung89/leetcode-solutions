# 2233. Maximum Product After K Increments

**Difficulty:** Medium · **Tags:** Array, Greedy, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/maximum-product-after-k-increments/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We may add 1 to array elements at most `k` times in total (the same element may be chosen repeatedly). Maximize the product of all elements and return it modulo `10^9 + 7`.

## Idea

Adding 1 to a value `x` multiplies the product by `(x + 1) / x`, which is largest when `x` is smallest. So every increment should go to the current minimum, and using all `k` increments never hurts. The direct way simulates this with a min-heap in O(k log n).

We can do it in bulk instead. After sorting, the greedy first raises `a[0]` to `a[1]`, then both to `a[2]`, and so on: it keeps a leveled prefix. Find the longest prefix `a[0..m-1]` whose leveling up to `a[m-1]` costs at most `k`, that is `a[m-1] * m - sum(prefix) <= k`. The greedy only ever touches these `m` values, and in the end it spreads `sum(prefix) + k` over them as evenly as possible: `extra = total mod m` of them get `base + 1` and the rest get `base = total div m`. Because the prefix could not reach `a[m]`, `base + 1 <= a[m]`, so the untouched values stay at least as large and the picture is consistent.

The answer is `base^(m - extra) * (base + 1)^extra * a[m] * ... * a[n-1]`, all modulo `10^9 + 7`, which fast exponentiation computes quickly.

## Steps

1. Sort the array.
2. Grow `m` from 1 while `a[m] * (m + 1) - (prefix + a[m]) <= k`, adding `a[m]` to `prefix`.
3. Let `total = prefix + k`, `base = total div m`, `extra = total mod m`.
4. Return `base^(m-extra) * (base+1)^extra * product(a[m..n-1])` modulo `10^9 + 7`.

Products are taken modulo after each multiplication; in JavaScript and TypeScript the modular multiplications use `BigInt` because two residues can multiply past 2^53.

## Complexity

- **Time:** O(n log n) for the sort, plus O(n + log k) for the rest.
- **Space:** O(n) for the sorted copy.
