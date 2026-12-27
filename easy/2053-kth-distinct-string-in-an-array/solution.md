# 2053. Kth Distinct String in an Array

**Difficulty:** Easy · **Tags:** Array, Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/kth-distinct-string-in-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Among the strings that occur exactly once in the array, return the k-th one in the order they appear, or an empty string if there are fewer than k of them.

## Idea

Whether a string is distinct depends on the whole array, so we cannot decide during a single left-to-right pass. Count every string first with a hash map, then walk the array again in its original order and count down `k` each time we meet a string whose count is 1.

## Steps

1. Build a map from string to number of occurrences.
2. Scan the array in order; for each string with count 1, decrement `k`.
3. When `k` reaches 0, return that string.
4. If the scan ends, return `""`.

## Complexity

- **Time:** O(n · L), where L is the string length (hashing each string).
- **Space:** O(n) for the counts.
