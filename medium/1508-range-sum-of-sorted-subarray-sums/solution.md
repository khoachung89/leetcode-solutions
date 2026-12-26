# 1508. Range Sum of Sorted Subarray Sums

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search, Sorting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/range-sum-of-sorted-subarray-sums/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Take the sums of all `n * (n + 1) / 2` contiguous subarrays of a positive array, sort them, and return the total of the entries at 1-based positions `left..right`, modulo `10^9 + 7`.

## Idea

Listing and sorting every sum works for small `n` (O(n² log n)), but we never need the list itself. Write the answer as `F(right) - F(left - 1)`, where `F(k)` is the total of the `k` smallest subarray sums.

For a threshold `v`, all numbers are positive, so the subarrays ending at `j` whose sum is `<= v` are exactly those starting at `i..j` for some smallest `i`, and `i` only moves right as `j` grows: a sliding window counts them in O(n). Their total is also cheap: with prefix sums `P` and prefix sums of prefix sums `PP`, the sums of subarrays ending at `j` and starting in `[i, j]` add up to `(j - i + 1) * P[j + 1] - (PP[j + 1] - PP[i])`.

Binary search the smallest `v` with at least `k` sums `<= v`. Every sum below `v` is among the `k` smallest, and the remaining places are filled by copies of `v`, so `F(k) = total(v) - (count(v) - k) * v`.

## Steps

1. Build `P` (prefix sums) and `PP` (prefix sums of `P`).
2. `countAndSum(v)`: slide `i` forward while `P[j + 1] - P[i] > v`; add `j - i + 1` to the count and the window formula to the total.
3. `F(k)`: binary search `v` in `[min(nums), sum(nums)]` for the smallest value with `count(v) >= k`, then correct for the extra copies of `v`.
4. Return `(F(right) - F(left - 1)) mod (10^9 + 7)`.

All intermediate totals stay below about `5 * 10^10`, so 64-bit integers (and JavaScript numbers) are exact; the modulo is taken only at the end.

## Complexity

- **Time:** O(n log S), where `S` is the sum of the array (two binary searches, O(n) per check).
- **Space:** O(n) for the prefix arrays.
