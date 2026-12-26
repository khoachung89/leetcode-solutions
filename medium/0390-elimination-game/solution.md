# 390. Elimination Game

**Difficulty:** Medium · **Tags:** Math, Recursion · [Problem on LeetCode](https://leetcode.com/problems/elimination-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Start with the numbers `1..n` in a row. Repeatedly remove every other number, beginning with the first one, sweeping alternately left-to-right and right-to-left, until one number is left. Return it.

## Idea

After every sweep the survivors still form an arithmetic sequence, and the gap between them doubles. So we only need three facts: the first element (`head`), the gap (`step`) and how many are left. The head changes only when the first element is removed: always on a left-to-right sweep, and on a right-to-left sweep only when the count is odd (then the sweep reaches the first element as well).

## Steps

1. Set `head = 1`, `step = 1`, `remaining = n`, direction = left.
2. While `remaining > 1`:
   - if the sweep goes left-to-right, or `remaining` is odd, set `head += step`;
   - halve `remaining` (rounding down), double `step`, flip the direction.
3. Return `head`.

## Complexity

- **Time:** O(log n), the count halves each round.
- **Space:** O(1).
