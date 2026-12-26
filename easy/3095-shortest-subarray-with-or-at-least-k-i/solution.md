# 3095. Shortest Subarray With OR at Least K I

**Difficulty:** Easy · **Tags:** Array, Bit Manipulation, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/shortest-subarray-with-or-at-least-k-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the length of the shortest non-empty subarray whose bitwise OR is at least `k`, or `-1` if none exists.

## Idea

The array is tiny (at most 50 elements), so try every start. Extending a subarray to the right can only switch more bits on, so its OR never decreases. For a fixed start, the first end where the OR reaches `k` gives the shortest subarray from that start; there is no reason to go further. We also never need to look at lengths that are not shorter than the best already found.

For large inputs see problem 3097, which uses a sliding window with per-bit counts.

## Steps

1. `best = n + 1`.
2. For each start `i`, OR elements `j = i, i + 1, ...` while `j - i + 1 < best`; at the first `j` where the OR is at least `k`, set `best = j - i + 1` and stop.
3. Return `best` if it is at most `n`, otherwise `-1`.

## Complexity

- **Time:** O(n²) in the worst case.
- **Space:** O(1).
