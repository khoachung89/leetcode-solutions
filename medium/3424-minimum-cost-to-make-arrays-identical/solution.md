# 3424. Minimum Cost to Make Arrays Identical

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-make-arrays-identical/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Turn `arr` into `brr` as cheaply as possible. Two tools are available: cut `arr` into pieces and reorder them for a fixed price `k`, and add or subtract from single elements for a price equal to the amount changed.

## Idea

Splitting into pieces of length one lets a single rearrangement produce any permutation, so rearranging twice is never useful. That leaves two plans:

- **No rearrangement:** every position is fixed on its own, costing `sum |arr[i] - brr[i]|`.
- **One rearrangement:** pay `k`, then choose the pairing of values that minimizes the total absolute difference. Pairing the sorted arrays element by element is optimal (crossing pairs can always be uncrossed without increasing the sum).

The answer is the cheaper of the two.

## Steps

1. `direct = sum |arr[i] - brr[i]|`.
2. Sort copies of both arrays; `matched = sum |a[i] - b[i]|`.
3. Return `min(direct, k + matched)`.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n) for the sorted copies.

Totals reach about `2 * 10^10` and `k` can be that large too, so C# uses `long`.
