# 996. Number of Squareful Arrays

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, Dynamic Programming, Backtracking, Bit Manipulation, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/number-of-squareful-arrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the distinct orderings of an array (at most 12 numbers, duplicates allowed) in which every two neighbouring numbers add up to a perfect square. Orderings that look identical count once.

## Idea

This is "permutations with duplicates" (LeetCode 47) plus a constraint that only involves neighbours. Build the ordering left to right and check the new neighbour pair the moment a number is placed; a failing pair cuts off the whole subtree, which keeps the search small even though 12! is large.

To count each distinct ordering once, sort the array and use the usual rule: among equal values, a copy may be placed only if the previous equal copy is already used. That fixes the order in which equal copies are used, so identical orderings are generated exactly once.

## Steps

1. Sort the numbers and keep a `used` flag per position.
2. Recursively fill the next slot: try each unused index `i`, skipping it when `nums[i] == nums[i-1]` and copy `i-1` is unused.
3. If a previous number exists and `prev + nums[i]` is not a perfect square, skip.
4. Mark, recurse, unmark. A full ordering counts 1.

## Complexity

- **Time:** O(n!) in the worst case, far less in practice because the square test prunes most branches (n ≤ 12).
- **Space:** O(n) for the recursion and flags.
