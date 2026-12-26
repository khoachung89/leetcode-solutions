# 2139. Minimum Moves to Reach Target Score

**Difficulty:** Medium · **Tags:** Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-moves-to-reach-target-score/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Starting from 1, each move either adds 1 or doubles the number, and doubling may be used at most `maxDoubles` times. Return the fewest moves needed to reach exactly `target`.

## Idea

Think backwards from `target` to 1: the moves become "subtract 1" and "halve" (only on an even number). A halving saves the most when the number is largest, so doubles are best spent at the end of the forward path, that is, at the start of the backward walk. Greedily: while doubles remain, halve if even, otherwise subtract 1 to make it even. Once doubles run out, the remaining distance to 1 is covered by single steps in one go (`target - 1`), which avoids a loop of up to 10^9 iterations.

## Steps

1. While `target > 1` and doubles remain: if `target` is odd, subtract 1; else halve it and use one double. Count one move each time.
2. Add `target - 1` for the remaining increments.

## Complexity

- **Time:** O(min(maxDoubles, log target)) iterations: at most two moves per halving.
- **Space:** O(1).
