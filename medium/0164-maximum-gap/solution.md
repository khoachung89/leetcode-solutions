# 164. Maximum Gap

**Difficulty:** Medium · **Tags:** Array, Sorting, Bucket Sort, Radix Sort, Pigeonhole Principle · [Problem on LeetCode](https://leetcode.com/problems/maximum-gap/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

If the array were sorted, what would be the largest difference between two neighbouring values? Return 0 for fewer than two elements, and do it in linear time and space.

## Idea

Sorting gives the answer in O(n log n); the challenge is to avoid a full sort. Let `lo` and `hi` be the smallest and largest values. The `n - 1` gaps between sorted neighbours add up to `hi - lo`, so the largest gap is at least `(hi - lo) / (n - 1)` (pigeonhole). Split the range into buckets of width `size = max(1, floor((hi - lo) / (n - 1)))`. Two values in the same bucket differ by less than `size`, which is not more than the answer, so the maximum gap never needs to be found *inside* a bucket. It is always between the maximum of one non-empty bucket and the minimum of the next non-empty bucket. That means we only store each bucket's minimum and maximum.

## Steps

1. If there are fewer than two values, or all values are equal, return 0.
2. Compute `size` as above and `count = (hi - lo) / size + 1` buckets.
3. Put each value `x` in bucket `(x - lo) / size`, updating that bucket's min and max.
4. Walk the buckets in order, skipping empty ones. The candidate gap is the bucket's min minus the max of the previous non-empty bucket (start with `lo`).
5. Return the largest candidate.

## Complexity

- **Time:** O(n), there are fewer than 2n buckets and each value is placed once.
- **Space:** O(n) for the buckets.
