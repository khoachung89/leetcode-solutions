# 2576. Find the Maximum Number of Marked Indices

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/find-the-maximum-number-of-marked-indices/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
You may repeatedly pick two unmarked indices `i` and `j` with `2 * nums[i] <= nums[j]` and mark both. Find the largest number of indices that can end up marked.

## Idea
Marking happens in pairs, so at most `n / 2` pairs exist. After sorting, if `k` pairs are possible then the `k` smallest values can always be matched with the `k` largest values (an exchange argument: swapping a pair's small element for a smaller one, or its big element for a bigger one, keeps it valid). So the small partners come from the lower half and the big partners from the upper half. Walk the upper half with `j` and keep a pointer `i` on the smallest unmatched lower-half value: whenever `2 * nums[i] <= nums[j]`, they form a pair and `i` advances. Since both halves are scanned in increasing order, this greedy matching finds the maximum.

## Steps
1. Sort a copy of the array; let `half = n / 2`.
2. `i = 0`; for `j` from `n - half` to `n - 1`: if `i < half` and `2 * nums[i] <= nums[j]`, increment `i`.
3. Return `2 * i`.

## Complexity
- **Time:** O(n log n) for sorting, then O(n).
- **Space:** O(n) for the sorted copy (O(log n) if sorting in place).
