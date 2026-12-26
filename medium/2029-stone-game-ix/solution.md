# 2029. Stone Game IX

**Difficulty:** Medium · **Tags:** Array, Math, Greedy, Minimax, Counting, Game Theory, Nim Game, Zero-Sum Game · [Problem on LeetCode](https://leetcode.com/problems/stone-game-ix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two players alternately take any stone and add its value to a running total. Whoever makes the total a multiple of 3 loses; if the stones run out first, the second player (Bob) wins. Decide whether the first player (Alice) wins with perfect play.

## Idea

Only values mod 3 matter, so count stones with residue 0, 1 and 2. Ignoring zeros, once the first non-zero stone is chosen the play is forced: after starting with 1 the running sum must go 1, 2 (by adding 1), 1 (by adding 2), 2, ... so the sequence of residues is `1,1,2,1,2,...`; starting with 2 it is `2,2,1,2,1,...`. A zero stone does not change the sum and simply passes the turn, so zeros only matter by parity.

- **Even zeros:** they cancel out. Alice wins exactly when both residue 1 and residue 2 exist: she starts with the rarer residue and Bob is the first to be stuck.
- **Odd zeros:** Bob effectively gets one extra pass. Alice can only win if one residue outnumbers the other by more than 2, so that Bob is forced to complete a multiple of 3 before the stones run out.

## Steps

1. Count `c0`, `c1`, `c2` of the stones by value mod 3.
2. If `c0` is even, return `c1 >= 1 and c2 >= 1`.
3. Otherwise return `|c1 - c2| > 2`.

## Complexity

- **Time:** O(n) to count.
- **Space:** O(1).
