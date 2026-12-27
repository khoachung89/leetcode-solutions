# 2215. Find the Difference of Two Arrays

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/find-the-difference-of-two-arrays/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given two integer arrays, return two lists: the distinct values that appear in the first array but not in the second, and the distinct values that appear in the second but not in the first.

## Idea

Turn each array into a hash set. That removes duplicates and makes "is `x` in the other array?" an O(1) question. Then the first list is every value of the first set missing from the second set, and the second list the other way round.

## Steps

1. Build `set1` from `nums1` and `set2` from `nums2`.
2. Collect the values of `set1` not in `set2`.
3. Collect the values of `set2` not in `set1`.
4. Return the two lists in that order.

## Complexity

- **Time:** O(n + m) to build the sets and scan them.
- **Space:** O(n + m) for the sets.

## Tests

The values inside each list may come in any order, but the two lists themselves may not swap places, so each list is judged with `$permutationOf` while the outer list stays in order. Extra cases: arrays with the same values (both lists empty), negative values and heavy duplicates, single elements (which would fail if the lists were swapped), and a case where only duplicates differ.
