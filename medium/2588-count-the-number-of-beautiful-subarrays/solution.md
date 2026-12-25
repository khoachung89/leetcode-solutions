# 2588. Count the Number of Beautiful Subarrays

**Difficulty:** Medium · **Tags:** Array, Hash Table, Bit Manipulation, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-beautiful-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation picks two different positions of a subarray and a bit set in both of them, and clears that bit in both. A subarray is beautiful if some sequence of operations turns all of its elements into zero. Count the beautiful subarrays.

## Idea

Each operation removes exactly two copies of a single bit position. So bit `b` can be cleared everywhere exactly when it is set in an even number of elements, and the bits never interact. "Every bit is set an even number of times" is the same as "the XOR of the subarray is 0".

Subarray `(i, j]` has XOR `prefix[j] ^ prefix[i]`, which is 0 exactly when `prefix[i] == prefix[j]`. That turns the problem into counting pairs of equal prefix XORs, the same pattern as counting subarrays with a given sum (problem 560), with XOR in place of addition. Keep a hash map from prefix value to how often it has appeared (starting with `0 -> 1` for the empty prefix); each new prefix pairs with all earlier equal ones.

With `n = 10^5` the count can reach about 5 * 10^9, so C# returns a `long`.

## Steps

1. `seen = {0: 1}`, `prefix = 0`, `count = 0`.
2. For each `x`: `prefix ^= x`; add `seen[prefix]` (0 if absent) to `count`; increment `seen[prefix]`.
3. Return `count`.

## Complexity

- **Time:** O(n) on average.
- **Space:** O(n) for the map.
