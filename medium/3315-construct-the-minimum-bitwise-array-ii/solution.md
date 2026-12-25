# 3315. Construct the Minimum Bitwise Array II

**Difficulty:** Medium · **Tags:** Array, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/construct-the-minimum-bitwise-array-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For each prime `p` in the list, find the smallest non-negative `x` with `x OR (x + 1) = p`, or -1 if there is none. The values go up to about `10^9` here, so trying every `x` is too slow.

## Idea

Adding 1 to `x` turns its run of trailing ones into zeros and the zero above them into a one, so `x | (x + 1)` is `x` with its lowest zero bit set. The result is always odd, so `p = 2` has no answer. For odd `p`, `x` must be `p` with one bit of its trailing run of ones cleared. Clearing bit `j` of that run works because bit `j` is then the lowest zero of `x`, and `x + 1` sets it back. To make `x` as small as possible, clear the **highest** bit of the run: if `p` has `t` trailing ones, `x = p - 2^(t-1)`.

## Steps

1. If `p` is even (only 2 is), the answer is -1.
2. Otherwise count the trailing ones `t` of `p`.
3. The answer is `p - 2^(t - 1)`.

## Complexity

- **Time:** O(n log V), a scan of the trailing bits for each value.
- **Space:** O(1) besides the output.
