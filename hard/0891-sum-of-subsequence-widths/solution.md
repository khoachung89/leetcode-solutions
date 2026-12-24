# 891. Sum of Subsequence Widths

**Difficulty:** Hard · **Tags:** Array, Math, Sorting · [Problem on LeetCode](https://leetcode.com/problems/sum-of-subsequence-widths/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The width of a non-empty subsequence is its largest value minus its smallest. Add up the widths of all subsequences of an array, modulo `10^9 + 7`.

## Idea

There are `2^n` subsequences, far too many to list. Instead ask how much each element contributes. The sum of widths is (sum of all maxima) minus (sum of all minima), and which elements are picked matters, not their order, so we can sort. In the sorted array, `a[i]` is the maximum of exactly the subsequences that contain it plus any subset of the `i` smaller elements: `2^i` of them. It is the minimum of `2^(n-1-i)` subsequences (any subset of the larger ones). Ties do not break this: with equal values each subsequence is still counted once as "max at the last chosen index" and once as "min at the first chosen index".

So the answer is `sum over i of a[i] * (2^i - 2^(n-1-i))`.

## Steps

1. Sort the array.
2. Precompute `2^i mod M` for `i = 0..n-1`.
3. Add `a[i] * (pow2[i] - pow2[n - 1 - i])` for each `i`, reducing modulo `M`.
4. Return the total made non-negative.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy and the powers.
