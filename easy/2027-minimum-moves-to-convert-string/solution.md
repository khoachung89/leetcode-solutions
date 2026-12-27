# 2027. Minimum Moves to Convert String

**Difficulty:** Easy · **Tags:** String, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-moves-to-convert-string/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string holds only `'X'` and `'O'`. One move turns any three consecutive characters into `'O'`. Return the fewest moves that leave no `'X'` in the string.

## Idea

Look at the leftmost `'X'`. Some move has to cover it, and nothing to its left needs covering. Among all moves that cover it, the one that starts exactly on it reaches furthest to the right, so it clears at least as much as any alternative. Taking that move and jumping three positions ahead is therefore always safe, and repeating the argument gives an optimal greedy.

## Steps

1. Set `moves = 0`, `i = 0`.
2. While `i < len(s)`: if `s[i]` is `'X'`, add one move and jump to `i + 3`; otherwise step to `i + 1`.
3. Return `moves`.

A move may hang past the end of the string (as long as it starts inside, the real move can be shifted left to fit); since everything to the left is already clean, this never changes the count.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
