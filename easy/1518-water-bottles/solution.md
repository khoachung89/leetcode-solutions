# 1518. Water Bottles

**Difficulty:** Easy · **Tags:** Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/water-bottles/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You start with some full bottles and can trade a fixed number of empty bottles for one full bottle. Find how many bottles you can drink in total.

## Idea

Drink everything you have, then trade as many groups of empties as possible. The empties left over from a trade are not lost: they join the empties of the bottles you just got. Repeat until fewer empties remain than one trade needs. Each round divides the empties by at least `numExchange`, so the loop is short.

(There is also a closed form, `numBottles + (numBottles - 1) / (numExchange - 1)` with integer division, since each trade effectively costs `numExchange - 1` empties and you must keep one bottle at the end.)

## Steps

1. `drunk = empty = numBottles`.
2. While `empty >= numExchange`: `fresh = empty / numExchange`, add `fresh` to `drunk`, and set `empty = empty % numExchange + fresh`.
3. Return `drunk`.

## Complexity

- **Time:** O(log n) rounds (base `numExchange`).
- **Space:** O(1).
