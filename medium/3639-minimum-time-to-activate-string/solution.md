# 3639. Minimum Time to Activate String

**Difficulty:** Medium · **Tags:** Array, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-to-activate-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Positions of a string are replaced by `*` one per second in a given order. Find the first moment when at least `k` substrings contain a `*`, or `-1` if that never happens.

## Idea

Stars are only added, so the number of substrings with a star never decreases with time: binary search on the time works. To count for a fixed time, count the complement: a substring without a star lies inside one maximal star-free run, and a run of length `L` has `L(L+1)/2` substrings. If even all `n(n+1)/2` substrings are fewer than `k`, the answer is `-1`. The characters themselves never matter.

## Steps

1. If `n(n+1)/2 < k`, return `-1`.
2. Binary search `t` in `[0, n-1]`.
3. For a candidate `t`, mark `order[0..t]`, sum `L(L+1)/2` over star-free runs and subtract from the total.
4. Move to the left half when the count reaches `k`, otherwise to the right half.

## Complexity

- **Time:** O(n log n).
- **Space:** O(n).
