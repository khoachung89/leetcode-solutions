# 2150. Find All Lonely Numbers in the Array

**Difficulty:** Medium · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/find-all-lonely-numbers-in-the-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A value is lonely when it occurs exactly once in the array and neither the value one below nor the value one above occurs at all. Return all lonely values in any order.

## Idea

Both conditions are questions about counts: "how many times does `x` appear?" and "does `x - 1` or `x + 1` appear?". One frequency map answers all of them in O(1). Build it, then test each distinct value.

Sorting would also work (compare with neighbours in sorted order), but costs O(n log n) and has more edge cases at the ends.

## Steps

1. Count every value in a hash map.
2. For each distinct `x` with count 1, keep it if neither `x - 1` nor `x + 1` is a key.
3. Return the kept values.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the map.

## Tests

The result may come in any order (`unordered` mode). Extra cases: a single value, a duplicated value (never lonely), a run of consecutive numbers (none lonely), the smallest and largest allowed values, values spaced by 2, and a value whose neighbour is duplicated.
