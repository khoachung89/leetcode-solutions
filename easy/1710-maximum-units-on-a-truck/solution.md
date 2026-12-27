# 1710. Maximum Units on a Truck

**Difficulty:** Easy · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-units-on-a-truck/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There are several kinds of boxes, each kind with a number of boxes available and a number of units per box. A truck holds at most a given number of boxes. Return the largest total of units it can carry.

## Idea

Every box takes the same space, one slot, so a slot is worth exactly the units of the box placed in it. Filling each slot with the most valuable box still available is therefore optimal: sort the kinds by units per box, descending, and take as many as fit from each kind in turn. This is the fractional-knapsack argument with equal weights.

## Steps

1. Sort the box kinds by units per box, largest first.
2. For each kind, take `min(available, remaining slots)` boxes and add their units.
3. Stop when the truck is full; return the total.

## Complexity

- **Time:** O(m log m) for sorting the `m` kinds.
- **Space:** O(m) for the sorted copy (O(1) extra if sorting in place).
