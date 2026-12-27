# 2739. Total Distance Traveled

**Difficulty:** Easy · **Tags:** Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/total-distance-traveled/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A truck burns one litre per 10 km from its main tank. Each time exactly 5 litres have been used from the main tank, one litre is moved from a spare tank into the main tank, if the spare tank has any left. Return how far the truck can drive.

## Idea

Simulate in chunks of 5 litres instead of litre by litre: while the main tank holds at least 5 litres, burn 5 (50 km) and top it up by one litre if the spare tank allows. When fewer than 5 litres remain, no further transfer can happen, so the rest just converts at 10 km per litre.

## Steps

1. While `mainTank >= 5`: subtract 5, add 50 km, and if `additionalTank > 0` move one litre across.
2. Add `mainTank * 10` km for what is left.

## Complexity

- **Time:** O(mainTank / 4) loop rounds at most (each round lowers the main tank by at least 4).
- **Space:** O(1).
