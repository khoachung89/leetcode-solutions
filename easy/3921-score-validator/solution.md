# 3921. Score Validator

**Difficulty:** Easy · **Tags:** Array, String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/score-validator/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Read a list of scoring events (runs, a counted event `"W"`, and two extras worth one point each) from left to right, keeping a score and a counter, and stop early once the counter reaches 10. Return the final score and counter.

## Idea
This is a direct simulation: each event either adds its number, adds one, or bumps the counter. The only detail is to stop right after the tenth `"W"`.

## Steps
1. Start with `score = 0`, `counter = 0`.
2. For each event: `"W"` increments the counter and stops the loop if it hits 10; `"WD"` and `"NB"` add 1; a digit adds its value.
3. Return `[score, counter]`.

## Complexity
- **Time:** O(n).
- **Space:** O(1).
