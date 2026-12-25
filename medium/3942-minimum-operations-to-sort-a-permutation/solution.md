# 3942. Minimum Operations to Sort a Permutation

**Difficulty:** Medium · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-sort-a-permutation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A permutation of `0..n-1` may only be reversed as a whole or rotated left by one position. Find the fewest operations that sort it, or `-1` if it can never be sorted.

## Idea
Picture the array written around a circle. Rotating does not change the circular order at all, and reversing only mirrors it. So the array can be sorted only if, read around the circle, it is `0, 1, ..., n-1` either forwards or backwards: every next element (wrapping around) is the previous one plus 1, or minus 1, modulo `n`. Otherwise the answer is `-1`.

Such an array is fully described by two numbers: its **direction** `d` (forwards or backwards) and its **first element** `s`. The operations act on these simply:
- rotate left: `s` moves one step along the direction (`s + 1` forwards, `s - 1` backwards);
- reverse: the direction flips, and the new first element is the old last one (`s - 1` when going forwards, `s + 1` when going backwards).

The target is (forwards, `0`). There are only `2n` states with two moves each, so a BFS finds the shortest sequence in O(n). (For `n = 2` both directions describe the same array, so (backwards, `0`) also counts as sorted; for `n = 1` the answer is 0.)

## Steps
1. If `n == 1` return 0.
2. Check whether the array is a forward or backward cyclic run; if neither, return `-1`.
3. BFS from `(d, nums[0])` with the two transitions above until a sorted state is reached; return its distance.

## Complexity
- **Time:** O(n) for the check and the BFS over `2n` states.
- **Space:** O(n) for the distance table.
