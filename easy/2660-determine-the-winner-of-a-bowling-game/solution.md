# 2660. Determine the Winner of a Bowling Game

**Difficulty:** Easy · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/determine-the-winner-of-a-bowling-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two bowlers each have a list of pins knocked per turn. A turn counts double if either of the player's two previous turns hit 10 pins. Return 1 or 2 for the higher total, 0 for a tie.

## Idea

Just simulate the rule for each player: look back one and two turns and double the current value if either was a 10. Then compare the totals.

## Steps

1. Write `score(p)`: for each turn `i`, double `p[i]` when `p[i - 1] == 10` or `p[i - 2] == 10` (if those exist).
2. Compute both scores and return 1, 2 or 0.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
