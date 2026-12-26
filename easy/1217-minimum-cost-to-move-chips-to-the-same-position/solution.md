# 1217. Minimum Cost to Move Chips to The Same Position

**Difficulty:** Easy · **Tags:** Array, Math, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-cost-to-move-chips-to-the-same-position/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Chips sit at integer positions. Moving a chip by 2 is free, moving it by 1 costs 1. Find the cheapest way to gather all chips at one position.

## Idea

Free steps of 2 let any chip reach any position of the same parity at no cost, so only parity matters. Gather all chips on one even and one odd neighbouring position for free; then move the smaller group across, paying 1 per chip. Any chip whose parity differs from the meeting point must pay at least 1, so this is optimal.

## Steps

1. Count chips on odd positions.
2. Return `min(odd, n - odd)`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
