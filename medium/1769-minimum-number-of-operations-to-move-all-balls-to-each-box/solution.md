# 1769. Minimum Number of Operations to Move All Balls to Each Box

**Difficulty:** Medium · **Tags:** Array, String, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-operations-to-move-all-balls-to-each-box/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Boxes in a row each hold zero or one ball; moving a ball to an adjacent box costs one operation. For every box, report the total number of operations needed to gather all balls into that box.

## Idea

The answer for box `i` is the sum of distances from `i` to every ball. Split it into the balls on the left and the balls on the right. Sweeping left to right, when we step from box `i` to box `i + 1`, every ball at or before `i` gets one step farther, so the left cost grows by the number of balls seen so far. A mirror sweep from the right gives the right cost.

## Steps

1. Left sweep with `balls = cost = 0`: at box `i`, record `ans[i] = cost`, then add box `i`'s ball to `balls` and add `balls` to `cost`.
2. Right sweep, same rule from the end, adding the running cost to `ans[i]`.
3. Return `ans`.

## Complexity

- **Time:** O(n), two passes.
- **Space:** O(1) besides the output.
