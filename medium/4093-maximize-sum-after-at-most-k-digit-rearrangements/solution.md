# 4093. Maximize Sum After At Most K Digit Rearrangements

**Difficulty:** Medium · **Tags:** none listed on LeetCode yet · [Problem on LeetCode](https://leetcode.com/problems/maximize-sum-after-at-most-k-digit-rearrangements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Up to `k` times you may reorder the digits of one array element; maximise the final sum of the array.

## Idea
Rearranging a number never needs to happen twice, and the best reordering of one number is its digits sorted from largest to smallest (the first digit is then non-zero, so there is no leading-zero issue). Each element therefore has an independent, non-negative gain `best(x) - x`, and the operations are best spent on the `k` largest gains.

## Steps
1. Sum the array.
2. For each element, compute its gain: digits sorted in descending order, minus the element.
3. Sort the gains in descending order and add the first `k`.
4. Use 64-bit integers for the total.

## Complexity
- **Time:** O(n log n) (digit sorting is constant per number).
- **Space:** O(n).
