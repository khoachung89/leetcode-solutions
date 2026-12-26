# 1865. Finding Pairs With a Certain Sum

**Difficulty:** Medium · **Tags:** Array, Hash Table, Design · [Problem on LeetCode](https://leetcode.com/problems/finding-pairs-with-a-certain-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design an object over two integer arrays. One operation increases a single element of the second array; the other asks how many index pairs `(i, j)` have `nums1[i] + nums2[j]` equal to a given total.

## Idea

The arrays are lopsided: `nums1` has at most 1000 elements while `nums2` has up to 1e5, and `nums2` is the one that changes. Counting all pairs would be 1e8 work per query. Instead keep a hash map from each value of `nums2` to how many times it occurs. A query then scans only the short array: for each `x` in `nums1`, the number of partners is `freq[tot - x]`. An update touches one element of `nums2`, so it just moves one unit of count from the old value to the new value (and writes the new value back into the array so the next update knows it).

## Steps

1. Constructor: keep both arrays and build `freq`, the value counts of `nums2`.
2. `add(index, val)`: `old = nums2[index]`; decrement `freq[old]`; set `nums2[index] = old + val`; increment `freq[old + val]`.
3. `count(tot)`: sum `freq[tot - x]` (0 if absent) over every `x` in `nums1`.

## Complexity

- **Time:** O(n1 + n2) to build, O(1) per `add`, O(n1) per `count`.
- **Space:** O(n2) for the map.
