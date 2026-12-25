# 3960. Frequency Balance Subarray

**Difficulty:** Medium · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/frequency-balance-subarray/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Find the longest subarray that either holds a single distinct value, or in which every value occurs either `f` or `2f` times for some `f`, with both counts actually present.

## Idea
With `n <= 1000` we can afford to try every start `i` and extend the end `j` one element at a time, as long as each step updates the state and checks the condition in O(1).

Keep, for the current window:
- `count[v]`: occurrences of each value (values are compressed to `0..m-1` first),
- `freqOf[c]`: how many values occur exactly `c` times,
- `distinct` and `top`, the largest count (it only grows while extending).

The window is balanced when `distinct == 1`, or when `top` is even and the values with count `top` plus those with count `top / 2` are all the distinct values, with both groups non-empty. No other frequency can be present, because every value is counted in one of the two groups.

## Steps
1. Compress the values.
2. For each start `i`, reset the counters and extend `j` from `i` to `n - 1`, updating `count`, `freqOf`, `distinct` and `top`.
3. When the check passes, update the best length.

## Complexity
- **Time:** O(n^2).
- **Space:** O(n).
