# 1394. Find Lucky Integer in an Array

**Difficulty:** Easy · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/find-lucky-integer-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Call a value "lucky" when it occurs in the array exactly as many times as the value itself. Return the largest lucky value, or -1 if there is none.

## Idea

Everything depends on how often each value occurs, so count first. One pass builds a frequency map; a second pass over the map keeps the largest value whose count equals itself. Because the values are small (at most 500), a fixed-size counting array would work just as well.

## Steps

1. Count occurrences of each value.
2. Start with `best = -1`.
3. For each `(value, count)` with `value == count`, set `best = max(best, value)`.
4. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(k) for the k distinct values.
