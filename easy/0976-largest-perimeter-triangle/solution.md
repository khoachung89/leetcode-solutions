# 976. Largest Perimeter Triangle

**Difficulty:** Easy · **Tags:** Array, Math, Greedy, Sorting, Quicksort, Polygons · [Problem on LeetCode](https://leetcode.com/problems/largest-perimeter-triangle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick three lengths from the array that form a triangle of non-zero area and make its perimeter as large as possible; return that perimeter, or 0 when no three lengths form such a triangle.

## Idea

Three sides `a >= b >= c` form a proper triangle exactly when `b + c > a` (the other two inequalities hold automatically). Sort the lengths in descending order and fix the longest side `a[i]`. The two other sides must be shorter or equal, and the best choice for them is the next two values `a[i+1]` and `a[i+2]`: they give the largest possible `b + c`, so if even they fail the inequality, nothing else with `a[i]` as the longest side can work. They also give the largest perimeter. The first `i` that passes therefore gives the answer.

## Steps

1. Sort descending.
2. For `i = 0, 1, ...`: if `a[i+1] + a[i+2] > a[i]`, return the sum of the three.
3. Return 0.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy (O(1) extra if sorting in place).
