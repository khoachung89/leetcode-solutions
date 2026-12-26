# 3238. Find the Number of Winning Players

**Difficulty:** Easy · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/find-the-number-of-winning-players/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each pick says which player took a ball of which color. Player `i` wins when they hold more than `i` balls of one single color. Count the winners.

## Idea

Colors are small, so a table `counts[player][color]` is all we need. Player `i` wins when the largest entry in their row is greater than `i`.

## Steps

1. Fill `counts` from the picks.
2. For each player `i`, take the largest count in their row and compare it with `i`.
3. Count the players for whom it is larger.

## Complexity

- **Time:** O(p + n * C), p picks and C = 11 colors.
- **Space:** O(n * C).
