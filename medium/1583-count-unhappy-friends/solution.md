# 1583. Count Unhappy Friends

**Difficulty:** Medium · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/count-unhappy-friends/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`n` friends (n even) are split into pairs, and each friend ranks all the others. A friend `x` paired with `y` is unhappy if some `u` exists whom `x` prefers to `y` and who also prefers `x` to their own partner. Count the unhappy friends.

## Idea

The rule compares positions in preference lists, so the work is all about answering "does `a` prefer `b` to `c`?" quickly. Build `rank[a][b]` = position of `b` in `a`'s list once; then the comparison is two lookups.

For each `x`, the only candidates `u` are the friends listed before `x`'s partner in `x`'s list. Walk that prefix and stop at the first `u` with `rank[u][x] < rank[u][partner[u]]`; `x` is unhappy then, and counted once.

## Steps

1. Fill `rank[x][y]` from the preference lists.
2. Record `partner[a] = b` and `partner[b] = a` for each pair.
3. For each `x`, scan `preferences[x]` up to (not including) its partner; if any `u` there ranks `x` above `partner[u]`, count `x` and stop scanning.
4. Return the count.

## Complexity

- **Time:** O(n²) to build the rank table; the scans are O(n²) in total.
- **Space:** O(n²) for the rank table.
