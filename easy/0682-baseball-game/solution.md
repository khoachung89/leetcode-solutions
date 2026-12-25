# 682. Baseball Game

**Difficulty:** Easy · **Tags:** Array, Stack, Simulation · [Problem on LeetCode](https://leetcode.com/problems/baseball-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Keep the score record of a game from a list of operations: an integer adds a score, `+` adds the sum of the last two scores, `D` doubles the last score, and `C` removes the last score. Return the sum of the final record.

## Idea

Every operation only touches the most recent scores, and `C` must undo the latest one, so the record is a stack. Simulate the operations on it and add up what remains.

## Steps

1. Use a list as a stack.
2. For a number, push it. For `+`, push the sum of the top two. For `D`, push twice the top. For `C`, pop.
3. Return the sum of the stack.

## Complexity

- **Time:** O(n) for n operations.
- **Space:** O(n) for the stack.
