# 2080. Range Frequency Queries

**Difficulty:** Medium · **Tags:** Array, Hash Table, Binary Search, Design, Segment Tree · [Problem on LeetCode](https://leetcode.com/problems/range-frequency-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a structure over a fixed array that answers many queries of the form: how many times does a given value appear between indexes `left` and `right` (inclusive)?

## Idea

For one value, only the positions where it occurs matter. Store, for every value, the sorted list of its indexes (scanning the array left to right produces them already sorted). A query then asks how many entries of that list fall in `[left, right]`, which two binary searches answer: the first position `>= right + 1` minus the first position `>= left`.

## Steps

1. In the constructor, append each index `i` to `pos[arr[i]]`.
2. For `query(left, right, value)`, return `0` if the value never occurs.
3. Otherwise return `lowerBound(list, right + 1) - lowerBound(list, left)`.

## Complexity

- **Time:** O(n) to build; O(log n) per query.
- **Space:** O(n) for all index lists together.
