# 1338. Reduce Array Size to The Half

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/reduce-array-size-to-the-half/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick a set of values and delete every occurrence of them from an even-length array. Return the smallest set size that deletes at least half of the elements.

## Idea

Choosing a value removes all of its copies, so a value is worth exactly its frequency. To reach half with as few choices as possible, always take the most frequent value still available: swapping any chosen value for a more frequent one can only remove more. So count frequencies, sort them in decreasing order and add them up until the running total reaches `n / 2`.

## Steps

1. Count each value's frequency with a hash map.
2. Sort the frequencies in decreasing order.
3. Add them one by one, counting how many were used; stop once `2 · removed >= n`.

## Complexity

- **Time:** O(n log n) in the worst case for sorting the frequencies (a counting sort by frequency makes it O(n)).
- **Space:** O(n) for the map.
