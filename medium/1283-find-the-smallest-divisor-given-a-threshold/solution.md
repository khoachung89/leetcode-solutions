# 1283. Find the Smallest Divisor Given a Threshold

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/find-the-smallest-divisor-given-a-threshold/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick a positive integer divisor. Every number in the array is divided by it and rounded up, and the results are added. Find the smallest divisor for which that total does not exceed the given limit.

## Idea

The total only goes down (or stays) as the divisor grows, so "the total fits under the limit" is false for small divisors and true from some point on. That monotone yes/no shape is exactly what binary search on the answer needs. The search range is `1 .. max(nums)`: with the largest value as divisor every term is 1, and the limit is at least the array length, so the top of the range always works.

## Steps

1. `lo = 1`, `hi = max(nums)`.
2. While `lo < hi`: let `mid` be the middle; compute `sum(ceil(x / mid))` as `(x + mid - 1) // mid`.
3. If that sum is at most the threshold, `mid` works, so set `hi = mid`; otherwise set `lo = mid + 1`.
4. Return `lo`.

The sum for `d = 1` can reach 5 * 10^10, so C# keeps it in a `long`.

## Complexity

- **Time:** O(n log M), where M is the largest value: log M probes, each a pass over the array.
- **Space:** O(1).
