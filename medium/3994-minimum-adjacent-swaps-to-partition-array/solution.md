# 3994. Minimum Adjacent Swaps to Partition Array

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-adjacent-swaps-to-partition-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Rearrange the array with swaps of neighbours so that it consists of the values below `a`, then the values in `[a, b]`, then the values above `b`. Return the fewest swaps modulo 10^9 + 7.

## Idea
Give each value a label: 0 below `a`, 1 inside `[a, b]`, 2 above `b`. A good array is one whose labels are sorted. The fewest adjacent swaps that sort a sequence equal its number of inversions (pairs `i < j` with `label[i] > label[j]`): every swap fixes at most one inversion, and bubble sort fixes exactly one per swap. Values with equal labels never need to pass each other.

With only three labels, inversions are easy to count in one pass: when we meet a value with label `c`, it forms an inversion with every earlier value whose label is larger than `c`.

## Steps
1. Keep counters `seen[0..2]` of labels met so far.
2. For each value, compute its label `c`, add `seen[c + 1] + ... + seen[2]` to the answer, then increment `seen[c]`.
3. Return the answer modulo 10^9 + 7 (it can reach about 5 * 10^9, so use 64-bit).

## Complexity
- **Time:** O(n).
- **Space:** O(1).
