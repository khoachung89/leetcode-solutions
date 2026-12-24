# 1964. Find the Longest Valid Obstacle Course at Each Position

**Difficulty:** Hard · **Tags:** Array, Binary Search, Binary Indexed Tree, Longest Increasing Subsequence · [Problem on LeetCode](https://leetcode.com/problems/find-the-longest-valid-obstacle-course-at-each-position/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every index `i` of an array of heights, report the length of the longest non-decreasing subsequence that ends exactly at index `i` (it must use `obstacles[i]` as its last element).

## Idea

This is the longest increasing subsequence problem with two twists: equal heights are allowed, and we need the answer for every ending position rather than once. The patience-sorting technique gives both. Keep `tails`, where `tails[L - 1]` is the smallest possible last height of a non-decreasing subsequence of length `L` seen so far; `tails` is itself non-decreasing. A new height `h` can extend every subsequence whose last height is `<= h`, so the longest course ending at `h` has length `i + 1`, where `i` is the first position in `tails` holding a value strictly greater than `h` (an upper bound, not a lower bound, because equal heights may follow each other). Then `h` becomes the new, smaller-or-equal tail for length `i + 1`.

## Steps

1. Start with an empty `tails`.
2. For each height `h`: binary-search the first index `i` with `tails[i] > h`.
3. If `i` equals the length of `tails`, append `h`; otherwise set `tails[i] = h`.
4. Record `i + 1` as the answer for this position.

## Complexity

- **Time:** O(n log n), one binary search per element.
- **Space:** O(n) for `tails` and the answer.
