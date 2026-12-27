# 2869. Minimum Operations to Collect Elements

**Difficulty:** Easy · **Tags:** Array, Hash Table, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-collect-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each operation pops the last element of the array into a collection. Count how many pops are needed before the collection contains every value from 1 to k.

## Idea

Pops always take the array from the back, so the answer is the length of the shortest suffix that contains all of 1..k. Walk from the end, remember which small values (at most k) have appeared, and stop as soon as k distinct ones were seen.

## Steps

1. Keep a set `seen` and a counter `ops`.
2. Walk the array from the last index backwards, adding 1 to `ops` for each element.
3. If the element is at most k, add it to `seen`; when `seen` has k values, return `ops`.

The problem guarantees that the whole array contains 1..k, so the loop always returns. (A k-bit mask works as well as the set, which is where the Bit Manipulation tag comes from.)

## Complexity

- **Time:** O(n), one backward pass.
- **Space:** O(k) for the set.
