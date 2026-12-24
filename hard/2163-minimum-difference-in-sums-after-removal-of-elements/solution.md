# 2163. Minimum Difference in Sums After Removal of Elements

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/minimum-difference-in-sums-after-removal-of-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array has `3n` elements. Delete any `n` of them; the remaining `2n` keep their order and split into a first half and a second half. Minimise (sum of first half) minus (sum of second half).

## Idea

After deleting, there is a boundary `k` (between `n` and `2n`) such that the first half is made of `n` elements taken from `nums[0..k)` and the second half of `n` elements taken from `nums[k..)`. For a fixed boundary the two choices are independent: take the `n` **smallest** on the left and the `n` **largest** on the right.

So we need, for every `k`, the smallest sum of `n` values in a growing prefix and the largest sum of `n` values in a growing suffix. Both are classic "keep the best n" heap sweeps:

- Left to right, keep the `n` chosen values in a max-heap; a new value smaller than the heap's top replaces it.
- Right to left, keep the `n` chosen values in a min-heap; a new value larger than the top replaces it.

Answer = minimum over `k` of `left[k] - right[k]`.

## Steps

1. Seed a max-heap with `nums[0..n)`; `left[n]` is their sum. For `k = n .. 2n-1`, push `nums[k]` in place of the top if it is smaller, updating the sum; store `left[k+1]`.
2. Seed a min-heap with `nums[2n..3n)`; `right[2n]` is their sum. For `k = 2n-1 .. n`, swap in `nums[k]` if it is larger than the top; store `right[k]`.
3. Return `min(left[k] - right[k])` for `k` in `n..2n`.

Sums can exceed 32 bits (up to about 10^10), so C# uses `long`.

## Complexity

- **Time:** O(n log n): each element enters a heap at most once per sweep.
- **Space:** O(n) for the heaps and the two arrays.
