# 2836. Maximize Value of Function in a Ball Passing Game

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/maximize-value-of-function-in-a-ball-passing-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Player `i` always passes the ball to `receiver[i]`. Starting from player `x`, the ball is passed exactly `k` times, and the score is `x` plus the ids of all players who receive it (repeats count each time). Return the best score over all starting players. `k` can be as large as about 1e10, so we cannot simulate pass by pass.

## Idea

The passing rule is a function graph: every node has exactly one outgoing edge. Walking `k` steps on such a graph is the classic job for **binary lifting**. For each power `2^b` keep two arrays:

- `jump_b[x]`: who holds the ball `2^b` passes after `x`;
- `gain_b[x]`: the sum of the ids that receive the ball during those `2^b` passes.

They double cheaply: `jump_{b+1}[x] = jump_b[jump_b[x]]` and `gain_{b+1}[x] = gain_b[x] + gain_b[jump_b[x]]`. Writing `k` in binary, the walk of length `k` is a chain of walks of lengths `2^b` for the set bits. So we keep, for every start `x`, a current holder `pos[x]` and a running score `acc[x]` (initially `x`), and for each set bit apply `acc[x] += gain_b[pos[x]]`, `pos[x] = jump_b[pos[x]]`. Processing bits from low to high is fine because a chain of jumps can be taken in any order of lengths.

Keeping only the current level (instead of a full table of all levels) needs O(n) memory. Scores reach about 1e15, which fits in a 64-bit integer and is still exact as a JavaScript number (below 2^53).

## Steps

1. `jump = receiver`, `gain = receiver` (level 0: one pass), `pos[x] = x`, `acc[x] = x`.
2. While `k > 0`: if the lowest bit of `k` is 1, advance every start by the current level; shift `k` right; if more bits remain, double `jump` and `gain`.
3. Return `max(acc)`.

## Complexity

- **Time:** O(n log k).
- **Space:** O(n).
