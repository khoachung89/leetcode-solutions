# 4065. Rearrange Array by Removing Distinct Values

**Difficulty:** Easy · **Tags:** Array, Hash Table, Sorting, Heap (Priority Queue), Simulation, Counting, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/rearrange-array-by-removing-distinct-values/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Repeatedly take one copy of every value still present, write those values in increasing order, and remove them, until nothing is left. Return everything written.

## Idea
Round `r` (counting from 0) takes exactly the values whose count is greater than `r`. So after counting, the output is: for each round up to the largest count, the sorted distinct values that still have copies left.

## Steps
1. Count each value and sort the distinct values.
2. For `r` from 0 to `maxCount - 1`, append every value with `count > r`, in sorted order.

## Complexity
- **Time:** O(d log d + d * maxCount), where `d` is the number of distinct values; this is at most O(n^2) and tiny for `n <= 100`.
- **Space:** O(n).
