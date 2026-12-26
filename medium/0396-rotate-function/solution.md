# 396. Rotate Function

**Difficulty:** Medium · **Tags:** Array, Math, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/rotate-function/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each rotation of the array, compute the weighted sum where the element at position `i` is multiplied by `i`. Return the largest of these sums.

## Idea

Computing each rotation from scratch costs O(n) each, O(n²) total. Instead compare two consecutive rotations: rotating right by one shifts every element one position up, adding one more copy of each element (`+ total`), except the element that wraps from the last position to position 0. That element had weight `n - 1` and now has weight 0, so after adding `total` we must subtract it `n` times:

`F(k) = F(k-1) + total - n * nums[n-k]`

## Steps

1. Compute `total = sum(nums)` and `F(0) = Σ i * nums[i]`.
2. For `k = 1 .. n-1`, apply the recurrence and track the maximum.
3. Return the maximum.

## Complexity

- **Time:** O(n).
- **Space:** O(1).

Intermediate values can exceed 32 bits, so C# uses `long`.
