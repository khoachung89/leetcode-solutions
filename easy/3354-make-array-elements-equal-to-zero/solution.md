# 3354. Make Array Elements Equal to Zero

**Difficulty:** Easy · **Tags:** Array, Simulation, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/make-array-elements-equal-to-zero/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Start at a position holding 0 and pick a direction. Moving step by step: on a 0 keep going, on a positive value decrease it by 1 and turn around. The walk ends when it leaves the array. Count the (start, direction) choices after which every value is 0.

## Idea

Starting on a zero, the walk bounces between the left part and the right part of the array, taking 1 off one side at each bounce, alternating sides. Whatever the details, it removes from the side it heads toward first, then the other, then the first again, and so on. So all values reach zero exactly when the two side totals are balanced: equal totals work in both directions, and totals that differ by 1 work only when you first head toward the larger side. Any bigger difference leaves something behind.

## Steps

1. Compute the total sum.
2. Walk left to right with a running prefix sum `left`; at each zero, `right = total - left`.
3. Add 2 when `left == right`, 1 when they differ by exactly 1.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
