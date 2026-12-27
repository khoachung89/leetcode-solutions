# 1854. Maximum Population Year

**Difficulty:** Easy · **Tags:** Array, Counting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximum-population-year/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each person is described by a birth year and a death year; they count as alive from the birth year up to, but not including, the death year. Return the earliest year in which the number of living people is largest.

## Idea

Years fall in a fixed range of 101 values, so instead of adding 1 to every year of every life we mark only the two ends: +1 at the birth year and -1 at the death year (a difference array). A running sum over the years then gives the population of each year, and we keep the first year where it reaches a new maximum.

## Steps

1. Make `delta` of size 101, indexed by `year - 1950`.
2. For each `[birth, death]`, do `delta[birth] += 1` and `delta[death] -= 1`.
3. Walk the years in order, adding `delta[i]` to `alive`.
4. When `alive` is strictly greater than the best so far, record this year. The strict comparison keeps the earliest year on ties.

## Complexity

- **Time:** O(n + R), where R = 101 is the number of years.
- **Space:** O(R).
