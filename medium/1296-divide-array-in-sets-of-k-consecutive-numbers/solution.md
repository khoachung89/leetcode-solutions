# 1296. Divide Array in Sets of K Consecutive Numbers

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/divide-array-in-sets-of-k-consecutive-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether the numbers can be split completely into groups of exactly `k` numbers, each group being `k` consecutive integers.

## Idea

Look at the smallest value still unused. Nothing smaller is left, so it cannot sit in the middle or end of a group: it must be the first number of a group. If it appears `c` times, it must start `c` groups, so each of the next `k - 1` values must be available at least `c` times. This choice is forced, so the greedy never makes a wrong decision; if some value runs short, no split exists.

Keep the counts in a hash map and visit the distinct values in sorted order, skipping values whose count has already dropped to zero.

## Steps

1. If the length is not a multiple of `k`, return false.
2. Count each value; sort the distinct values.
3. For each value `start` with a count `c > 0`: for every `v` in `start .. start + k - 1`, if `count[v] < c` return false, else subtract `c`.
4. Return true.

## Complexity

- **Time:** O(n log n) for sorting. The inner loops cost O(n) in total, because every group start with `c > 0` removes at least `k` numbers.
- **Space:** O(n) for the counts.
