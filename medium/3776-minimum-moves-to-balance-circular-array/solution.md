# 3776. Minimum Moves to Balance Circular Array

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/minimum-moves-to-balance-circular-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Values sit on a circle and at most one of them is negative. A move shifts one unit from a position to a neighbour. Find the fewest moves that make every value non-negative, or -1 if that cannot happen.

## Idea

If the total is negative, no amount of moving helps, so return -1. With no negative value, the answer is 0.

Otherwise only one position needs units, and a unit that starts `d` steps away costs exactly `d` moves to bring over. So it is best to take units from the closest positions first: distance 1 on both sides, then distance 2, and so on, taking at most what is needed. When the circle has even length, the two sides meet at the opposite position, which must be counted only once.

## Steps

1. If the sum is negative, return -1; if nothing is negative, return 0.
2. Let `need` be the deficit at the negative position.
3. For `d = 1, 2, ...`, take up to `need` units from the two positions at distance `d` (one position if they coincide), adding `taken * d` to the answer.
4. Stop when `need` is 0.

The answer can exceed 32 bits, so use a 64-bit integer.

## Complexity

- **Time:** O(n): each position is looked at once.
- **Space:** O(1) extra.
