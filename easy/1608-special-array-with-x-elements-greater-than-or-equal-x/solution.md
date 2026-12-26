# 1608. Special Array With X Elements Greater Than or Equal X

**Difficulty:** Easy · **Tags:** Array, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/special-array-with-x-elements-greater-than-or-equal-x/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find a number `x` such that exactly `x` entries of a non-negative array are at least `x`, or return -1 when no such `x` exists (if one exists it is unique).

## Idea

`x` can never exceed `n`, the array length, because at most `n` entries can be counted. So any value above `n` behaves exactly like `n`, and we can bucket-count the values in an array of size `n + 1`. Walking `x` from `n` down to `0`, the number of entries `>= x` is a running suffix sum of those buckets; the first `x` where the running sum equals `x` is the answer.

## Steps

1. Build `count[0..n]`, where values above `n` are added to `count[n]`.
2. For `x = n, n-1, ..., 0`, add `count[x]` to `atLeast`.
3. If `atLeast == x`, return `x`.
4. If the loop ends, return -1.

Uniqueness follows because `atLeast` never shrinks as `x` goes down while `x` strictly shrinks, so the two can meet at most once.

## Complexity

- **Time:** O(n), one counting pass and one pass over `x`.
- **Space:** O(n) for the buckets.
