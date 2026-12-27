# 2765. Longest Alternating Subarray

**Difficulty:** Easy · **Tags:** Array, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/longest-alternating-subarray/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the longest contiguous piece of length at least 2 whose consecutive differences go `+1, -1, +1, -1, ...` (so it zigzags between two values `a` and `a + 1`, starting with `a`). Return its length, or `-1` if there is none.

## Idea

A valid piece must start with a step of `+1`. From such a start, extend as long as the steps keep alternating; the run is maximal when the next step breaks the pattern. A new run cannot start strictly inside this one (inside it, the `+1` steps start at positions of the same parity, and a run starting there would be a suffix of the current one), but it can start at the run's last element: e.g. `1 2 1 2 3` breaks at `2 -> 3`, and `2 3` begins a fresh run. So jump to the last element and continue, which keeps the scan linear.

## Steps

1. Start at `i = 0`, `best = -1`.
2. If `nums[i+1] - nums[i] != 1`, move `i` by one.
3. Otherwise extend `j` from `i + 1` while the next step is `+1` when `j + 1 - i` is odd and `-1` when it is even; record `j - i + 1`; set `i = j`.
4. Return `best`.

## Complexity

- **Time:** O(n), each index is passed at most twice.
- **Space:** O(1).
