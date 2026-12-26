# 1431. Kids With the Greatest Number of Candies

**Difficulty:** Easy · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/kids-with-the-greatest-number-of-candies/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every child, decide whether handing them all of the extra candies would let them match or beat the current largest pile.

## Idea

Giving extras to one child leaves every other pile unchanged, so the bar to clear is simply the current maximum. Compute it once and compare each pile plus the extras against it.

## Steps

1. Find `best = max(candies)`.
2. For each pile `c`, output `c + extraCandies >= best`.

Ties count as "greatest", hence `>=`.

## Complexity

- **Time:** O(n), one pass for the maximum and one for the answers.
- **Space:** O(1) besides the output list.
