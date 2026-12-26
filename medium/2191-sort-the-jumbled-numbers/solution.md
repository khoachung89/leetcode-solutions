# 2191. Sort the Jumbled Numbers

**Difficulty:** Medium · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/sort-the-jumbled-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A table remaps each decimal digit to another digit. Order the numbers by the value they take once every digit is replaced through the table, keeping numbers whose remapped values are equal in their original relative order. The numbers themselves are returned unchanged.

## Idea

This is a sort by a derived key. Compute each number's remapped value once (rebuilding it digit by digit from the lowest place, so leading zeros of the result disappear naturally), then sort the indices by that key with a **stable** sort. Computing the key up front avoids redoing the digit work O(log n) times per element inside the comparator.

Two details: the number `0` has one digit, so its key is `mapping[0]`; and a stable sort is what keeps ties in input order (Python's `sorted`, JavaScript's `Array.prototype.sort`, LINQ's `OrderBy` all are).

## Steps

1. For each number, build its key: walk its digits from the right, add `mapping[digit] * place`, multiply `place` by 10. Zero maps to `mapping[0]`.
2. Stable-sort the indices `0..n-1` by key.
3. Return the original numbers in that order.

## Complexity

- **Time:** O(n log n + n·d), where d ≤ 10 is the number of digits.
- **Space:** O(n) for the keys and the index order.
