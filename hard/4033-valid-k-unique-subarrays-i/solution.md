# 4033. Valid K-Unique Subarrays I

**Difficulty:** Hard · **Tags:** Array, Hash Table, Bit Manipulation, Binary Indexed Tree, Segment Tree, Sliding Window, Hash Function, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/valid-k-unique-subarrays-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
For each query range of an array, decide whether that subarray holds exactly `k` different values and every value inside it occurs an even number of times.

## Idea
The two conditions are independent, so check each one fast.

- **Even counts:** give every value a random-looking 64-bit label and take prefix XORs. XOR cancels pairs, so a range has only even counts exactly when the prefix XOR before it equals the prefix XOR at its end (up to a negligible hash-collision chance). The labels come from a fixed integer mixer, so all four languages behave the same.
- **Distinct count:** the classic offline trick. Sort queries by right end and sweep it to the right; keep a `1` in a Fenwick tree only at the latest occurrence of each value seen so far. Then the number of distinct values in `[l, r]` is the tree sum over `l..r`.

## Steps
1. Build `pref[i]` = XOR of labels of `nums[0..i-1]`.
2. Sort query indexes by `r`.
3. Sweep `r`: when adding index `i`, remove the `1` at the previous occurrence of `nums[i]` and put a `1` at `i`.
4. For a query `[l, r]`: if `pref[l] == pref[r + 1]`, the answer is `sum(l..r) == k`; otherwise `false`.

## Complexity
- **Time:** O((n + q) log n).
- **Space:** O(n + q).
