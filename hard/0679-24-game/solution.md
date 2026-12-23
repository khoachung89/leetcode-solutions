# 679. 24 Game

**Difficulty:** Hard · **Tags:** Array, Math, Backtracking · [Problem on LeetCode](https://leetcode.com/problems/24-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given four cards with values 1 to 9, decide whether they can be combined with `+`, `-`, `*`, `/` (real division) and parentheses into an expression equal to 24.

## Idea

Any expression with parentheses is evaluated by repeatedly combining two current values into one. So instead of generating expressions, we pick any two of the remaining numbers, replace them by the result of one operation, and recurse on the shorter list. With four numbers the search is tiny (a few thousand leaves). Division makes the values real numbers, so results are compared with 24 using a small tolerance, and division by (almost) zero is skipped.

## Steps

1. If one number is left, check whether it is within `1e-6` of 24.
2. Otherwise, for every pair `(a, b)`, form `a + b`, `a - b`, `b - a`, `a * b`, and `a / b`, `b / a` when the divisor is not zero.
3. For each result, recurse on the other numbers plus the result; return true if any branch succeeds.
4. Return false if no branch works.

## Complexity

- **Time:** O(1): the input always has four cards, so the search tree has a fixed size.
- **Space:** O(1).
