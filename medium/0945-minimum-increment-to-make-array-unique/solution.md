# 945. Minimum Increment to Make Array Unique

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-increment-to-make-array-unique/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each move adds 1 to one element. Find the fewest moves after which no two elements are equal.

## Idea

Values can only go up, so the smallest numbers should claim the smallest values. After sorting, each number takes the first free value that is at least itself; that free value is just one more than whatever the previous number ended up as. Raising a number by more than this would only cost extra moves, and swapping targets between two numbers never helps, so this greedy is optimal.

## Steps

1. Sort the array.
2. Keep `need`, the smallest value not yet taken (start at 0).
3. For each `x` in order: set `need = max(need, x)`, add `need - x` to the answer, then `need += 1`.
4. Return the total.

## Complexity

- **Time:** O(n log n) for the sort (a counting pass over the value range gives O(n + max) instead).
- **Space:** O(n) for the sorted copy.
