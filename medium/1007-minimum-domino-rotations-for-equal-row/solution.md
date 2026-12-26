# 1007. Minimum Domino Rotations For Equal Row

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-domino-rotations-for-equal-row/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each domino has a top and a bottom number; rotating one swaps them. Find the fewest rotations that make the whole top row or the whole bottom row one value, or -1 if impossible.

## Idea

Whatever the final value is, the first domino must already show it on one side. So there are only two candidates: `tops[0]` and `bottoms[0]`. For a candidate, any domino without it on either side makes it impossible; otherwise count the dominoes that would need to turn to bring it to the top, and separately to the bottom, and take the smaller count.

## Steps

1. For each candidate `t` in `{tops[0], bottoms[0]}`:
   - Walk all dominoes. If neither side equals `t`, the candidate fails.
   - If the top is not `t`, the top row needs one rotation here; else if the bottom is not `t`, the bottom row needs one.
   - The candidate's cost is the smaller of the two counts.
2. Return the best cost among the candidates that did not fail, or -1.

A domino with `t` on both sides needs no rotation for either row, which the `else if` handles.

## Complexity

- **Time:** O(n), two passes.
- **Space:** O(1).
