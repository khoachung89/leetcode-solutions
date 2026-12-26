# 2104. Sum of Subarray Ranges

**Difficulty:** Medium · **Tags:** Array, Stack, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/sum-of-subarray-ranges/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The range of a subarray is its largest element minus its smallest. Add up the ranges of all contiguous, non-empty subarrays.

## Idea

The total splits into two independent sums: the sum of every subarray's maximum minus the sum of every subarray's minimum. Each of those is computed by contribution: element `j` is the maximum of every subarray that starts after the previous element that beats it and ends before the next one, so it contributes `nums[j] * (j - left) * (right - j)`. A monotonic stack finds `left` and `right` for every element in one pass. Ties need care so that a subarray with two equal maxima is counted once: pop on `<=` (for the max) so one side is strict and the other is not.

## Steps

1. For the maxima, sweep `i` from 0 to `n` (index `n` is a sentinel). While the stack top's value is `<= nums[i]` (or `i == n`), pop `j`; its left boundary is the new stack top (or -1) and its right boundary is `i`. Add `nums[j] * (j - left) * (i - j)`. Push `i`.
2. Do the same for the minima with `>=`.
3. Return the first sum minus the second.

## Complexity

- **Time:** O(n): each index is pushed and popped once per sweep.
- **Space:** O(n) for the stack.

The sums can exceed 32 bits, so C# uses `long`.
