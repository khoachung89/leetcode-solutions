# 3020. Find the Maximum Number of Elements in Subset

**Difficulty:** Medium · **Tags:** Array, Hash Table, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/find-the-maximum-number-of-elements-in-subset/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick as many values from the array as possible so that they can be laid out symmetrically as `x, x^2, x^4, ..., x^(2^m), ..., x^4, x^2, x`: each step squares the previous value up to a single peak, then the sequence mirrors back down. Return the largest possible size.

## Idea

The layout is fixed once the base `x` is chosen: every level below the peak is used twice and the peak once. So from each distinct base, climb `x -> x^2 -> x^4 ...` while the current value occurs at least twice (2 more elements per level). When the climb stops at a value `v`:

- if `v` occurs (exactly once), it is the peak: add 1;
- otherwise the last pair climbed cannot both stay; the previous level becomes the peak, which costs one element: subtract 1.

The value `1` is special because `1^2 = 1`: all ones can be used, but the length must be odd, so take the count or the count minus one.

Squares grow so quickly that each climb has at most about 5 steps (values are at most 10^9).

## Steps

1. Count every value.
2. Start the answer with the largest odd number not above the count of `1`.
3. For each other distinct value, climb while the count is at least 2, adding 2 per level; then add 1 if the stopping value exists, else subtract 1.
4. Return the best length seen (at least 1, since any single value works).

## Complexity

- **Time:** O(n log log M), effectively O(n).
- **Space:** O(n) for the counts.
