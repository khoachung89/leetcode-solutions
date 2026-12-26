# 3736. Minimum Moves to Equal Array Elements III

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/minimum-moves-to-equal-array-elements-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each move adds 1 to a single element. Find how many moves it takes, at least, until every element holds the same value.

## Idea

Values can only grow, so the common final value is at least the current maximum. Ending exactly at the maximum is cheapest: any higher target adds `n` more moves per extra unit. Each element then needs `max - x` moves.

## Steps

1. Find the maximum `top`.
2. Return the sum of `top - x` over all elements.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
