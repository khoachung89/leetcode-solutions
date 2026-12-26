# 907. Sum of Subarray Minimums

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Stack, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/sum-of-subarray-minimums/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Add up the minimum of every contiguous subarray of an integer array, and return the sum modulo 10^9 + 7.

## Idea

Turn the sum around: instead of finding the minimum of each of the O(n^2) subarrays, ask for each element `arr[i]` in how many subarrays it is the minimum. That happens when the subarray starts after the previous smaller element and ends before the next smaller one. If `left[i]` is the number of possible starts and `right[i]` the number of possible ends, `arr[i]` contributes `arr[i] * left[i] * right[i]`.

Equal values need care so that each subarray is credited to exactly one minimum: stop on the left at a strictly smaller element and on the right at a smaller **or equal** one. With this asymmetric rule a subarray whose minimum occurs several times is credited only to the rightmost occurrence.

Both distances come from a monotonic stack in one pass each.

## Steps

1. Left pass: keep a stack of indices with increasing values; pop while the top is `> arr[i]`. `left[i] = i - (top or -1)`.
2. Right pass from the end: pop while the top is `>= arr[i]`. `right[i] = (top or n) - i`.
3. Sum `arr[i] * left[i] * right[i]` modulo 10^9 + 7.

## Complexity

- **Time:** O(n): every index is pushed and popped at most once per pass.
- **Space:** O(n) for the stack and the two arrays.
