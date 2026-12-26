# 1310. XOR Queries of a Subarray

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/xor-queries-of-a-subarray/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each query `[l, r]`, return the XOR of all array values from index `l` to index `r` inclusive.

## Idea

XOR behaves like addition for prefix sums, and it is even its own inverse: `x ^ x = 0`. Let `prefix[i]` be the XOR of the first `i` elements. Then `prefix[r + 1] ^ prefix[l]` XORs the elements `0..r` with the elements `0..l-1`; the shared part `0..l-1` cancels out and leaves exactly `l..r`. One linear pass builds the prefix array, after which every query takes O(1).

## Steps

1. Build `prefix` of length `n + 1` with `prefix[0] = 0` and `prefix[i + 1] = prefix[i] ^ arr[i]`.
2. Answer each query `[l, r]` with `prefix[r + 1] ^ prefix[l]`.

## Complexity

- **Time:** O(n + q).
- **Space:** O(n) for the prefix array (plus the output).
