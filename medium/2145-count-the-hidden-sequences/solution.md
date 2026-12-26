# 2145. Count the Hidden Sequences

**Difficulty:** Medium · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-the-hidden-sequences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We know the gaps between consecutive numbers of an unknown integer sequence, and every number must lie within `[lower, upper]`. Count how many starting values give a valid sequence.

## Idea

The gaps fix the whole sequence up to a shift: choosing the first value only slides the same shape up or down. Put the first value at 0 and take prefix sums; the shape spans from its minimum `lo` to its maximum `hi`. A shift works exactly when the shifted span fits inside `[lower, upper]`, and the number of such shifts is `(upper - lower) - (hi - lo) + 1`, or 0 if the span is wider than the range.

## Steps

1. Walk the gaps keeping the running sum `cur`, its minimum `lo` and maximum `hi` (all starting at 0).
2. If at any point `hi - lo > upper - lower`, return 0 (the span only grows).
3. Return `(upper - lower) - (hi - lo) + 1`.

Prefix sums can reach 10^10, beyond 32 bits, so C# uses `long`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
