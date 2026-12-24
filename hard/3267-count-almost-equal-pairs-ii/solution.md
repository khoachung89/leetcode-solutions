# 3267. Count Almost Equal Pairs II

**Difficulty:** Hard · **Tags:** Array, Hash Table, Sorting, Counting, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/count-almost-equal-pairs-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Like part I, but up to two swap operations are allowed in total, each applied to either of the two numbers. Count the almost equal pairs.

## Idea

One swap in `x` and one in `y` that make them equal is the same as applying both swaps to the larger number: a swap is its own inverse, so `s1(x) = s2(y)` means `y = s2(s1(x))`, with `y` padded by leading zeros to the length of `x`. Two swaps in the same number are already allowed directly. So, exactly as in part I, sort the numbers and for each `x` generate every value reachable with **at most two** swaps of its digits, then look those values up in a counter of the numbers seen before.

With at most 7 digits there are 21 swaps, so at most `1 + 21 + 21 * 21` candidates per number, deduplicated by a set (different swap pairs often give the same number, and each match must be counted once).

## Steps

1. Sort; keep a counter of seen numbers.
2. For each `x`: collect `x`, all one-swap results and all two-swap results into a set.
3. Add the counter value of each member of the set; then count `x`.

## Complexity

- **Time:** O(n log n + n * D^4), about 450 candidates per number for `D = 7`.
- **Space:** O(n + D^4).
