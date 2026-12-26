# 3074. Apple Redistribution into Boxes

**Difficulty:** Easy · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/apple-redistribution-into-boxes/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick the fewest boxes whose total capacity can hold all the apples (packs may be split across boxes).

## Idea

Since apples can go into any box in any split, only the total capacity matters. To reach a capacity target with the fewest boxes, take the largest boxes first: any other choice of the same number of boxes has a total no bigger.

## Steps

1. Sum the apples.
2. Sort the capacities in decreasing order.
3. Take boxes until their total reaches the number of apples; return how many were taken.

## Complexity

- **Time:** O(m log m)
- **Space:** O(m) for the sorted copy
