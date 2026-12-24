# 1755. Closest Subsequence Sum

**Difficulty:** Hard · **Tags:** Array, Two Pointers, Dynamic Programming, Bit Manipulation, Meet in the Middle, Sorting, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/closest-subsequence-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Choose any subset of the array (possibly empty) so that its sum is as close as possible to `goal`, and return that smallest absolute difference.

## Idea
With up to 40 numbers, 2^40 subsets are far too many, but 2^20 is about a million. Split the array in two halves, list every subset sum of each half, and sort one list. A subset of the whole array is a subset of the left half plus a subset of the right half, so for each left sum `s` we only need the right sum nearest to `goal - s`, which binary search finds.

## Steps
1. Split `nums` into a left and a right half.
2. Generate all subset sums of each half (doubling the list for each element).
3. Sort the right sums.
4. For each left sum `s`, binary search for `goal - s` in the right sums and check the neighbours on both sides; track the smallest difference (stop early at 0).

## Complexity
- **Time:** O(2^(n/2) * n), dominated by sorting and the binary searches over 2^(n/2) sums.
- **Space:** O(2^(n/2)) for the two lists of sums.
