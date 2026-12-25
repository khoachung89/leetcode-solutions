# 2845. Count of Interesting Subarrays

**Difficulty:** Medium · **Tags:** Array, Hash Table, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-of-interesting-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Call an element "marked" when its remainder modulo `modulo` equals `k`. Count the subarrays in which the number of marked elements, taken modulo `modulo`, is again `k`.

## Idea

Replace each element by 1 if it is marked and 0 otherwise. Then a subarray's marked count is a difference of two prefix sums, and the condition becomes `(P[r] - P[l]) mod modulo == k`, i.e. `P[l] ≡ P[r] - k`. Storing prefix sums modulo `modulo` in a hash map lets us count, at each right end, how many earlier left ends satisfy this. This is the same "prefix sum plus complement lookup" pattern as counting subarrays with a given sum.

## Steps

1. Map `seen` starts with `{0: 1}` for the empty prefix; `prefix = 0`.
2. For each element: if it is marked, `prefix = (prefix + 1) mod modulo`.
3. Add `seen[(prefix - k) mod modulo]` to the answer (keep the remainder non-negative).
4. Increase `seen[prefix]`.

## Complexity

- **Time:** O(n).
- **Space:** O(min(n, modulo)) for the map.

The answer can reach about `n^2 / 2`, so it is a 64-bit value in C#.
