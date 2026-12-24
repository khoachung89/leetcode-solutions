# 2763. Sum of Imbalance Numbers of All Subarrays

**Difficulty:** Hard · **Tags:** Array, Hash Table, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/sum-of-imbalance-numbers-of-all-subarrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The imbalance of a list is the number of places where, after sorting it, two neighbours differ by more than 1. Add up the imbalance of every contiguous subarray.

## Idea

Think of the distinct values of a subarray as points on the number line. They split into maximal runs of consecutive integers, and the imbalance is exactly the number of gaps between runs: `runs - 1`. Fix the start `i` and extend the end `j` one step at a time. Adding a value that is already present changes nothing; a new value `x` makes a new run, but merges with the run below if `x - 1` is present and with the run above if `x + 1` is present. So the run count updates in O(1) per step, and the whole thing is O(n²), fine for `n <= 1000`. Values lie in `1..n`, so a boolean array of size `n + 2` replaces a hash set.

## Steps

1. For each start `i`, clear `seen` and set `runs = 0`.
2. For each end `j >= i` with `x = nums[j]`: if `x` is new, mark it, `runs += 1`, then subtract 1 for each of `x - 1`, `x + 1` already seen.
3. Add `runs - 1` to the answer.

## Complexity

- **Time:** O(n²).
- **Space:** O(n) for the `seen` array.
