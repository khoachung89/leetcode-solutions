# 991. Broken Calculator

**Difficulty:** Medium · **Tags:** Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/broken-calculator/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A calculator can only double the displayed number or subtract one from it. Starting from `startValue`, find the fewest operations that show `target`.

## Idea

Going forward it is unclear when to double and when to subtract. Reverse the process: from `target`, the inverse operations are "halve" (only if even) and "add 1". Now the choice is forced:

- If the target is odd, it cannot have come from doubling, so the last forward step was a subtraction: add 1.
- If it is even and still above `startValue`, halving is never worse. Adding 1 twice and then halving reaches `t/2 + 1` in 3 steps, while halving and then adding 1 does the same in 2, so any path that delays a halving can be rewritten shorter.

Once the value drops to `startValue` or below, the only way back up (forward: down) is one unit per step, so add the remaining gap.

## Steps

1. While `target > startValue`: if it is even, halve it; otherwise add 1. Count each step.
2. Return the count plus `startValue - target`.

## Complexity

- **Time:** O(log target): at least every second step halves the value.
- **Space:** O(1).
