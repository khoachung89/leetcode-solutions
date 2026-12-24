# 1537. Get the Maximum Score

**Difficulty:** Hard · **Tags:** Array, Two Pointers, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/get-the-maximum-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two sorted arrays of distinct numbers form two tracks. We walk left to right on one track and may jump to the other whenever we stand on a value present in both. The score is the sum of the distinct values visited; return the best score modulo `10^9 + 7`.

## Idea

The common values cut both arrays into matching segments. Every path passes through every common value (it is on both tracks), and between two consecutive common values it runs entirely along one array. So the segments are independent: for each one, take whichever array has the larger sum. Two pointers walk both arrays in sorted order, keeping a running sum per array; at a common value both sums collapse to `max(sum1, sum2) + value`.

The modulo must be applied only at the end: comparing sums after reducing them could pick the wrong segment. Totals stay below about `2 · 10^12`, which fits a 64-bit integer and is exact in a JavaScript number.

## Steps

1. `i = j = 0`, `sum1 = sum2 = 0`.
2. While either array has elements left:
   - if `nums1[i]` is smaller (or `nums2` is finished), add it to `sum1` and move `i`;
   - if `nums2[j]` is smaller (or `nums1` is finished), add it to `sum2` and move `j`;
   - if they are equal, set both sums to `max(sum1, sum2) + nums1[i]` and move both pointers.
3. Return `max(sum1, sum2) mod (10^9 + 7)`.

## Complexity

- **Time:** O(n + m), one merge-like pass.
- **Space:** O(1).
