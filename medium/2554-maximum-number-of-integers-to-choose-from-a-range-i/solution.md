# 2554. Maximum Number of Integers to Choose From a Range I

**Difficulty:** Medium · **Tags:** Array, Hash Table, Binary Search, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-integers-to-choose-from-a-range-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Pick as many distinct integers from `1..n` as possible, skipping every number in the `banned` list, so that the picked numbers add up to at most `maxSum`. Return how many can be picked.

## Idea

To fit the most numbers under a sum limit, always take the cheapest ones: any chosen set can swap a large number for a smaller unused allowed one without raising the sum. So walk `1, 2, 3, ...`, skip the banned ones (a hash set gives O(1) lookups; duplicates in `banned` do not matter), and stop at the first allowed number that would push the sum past the limit; every later number is even larger, so none of them fits either.

## Steps

1. Put `banned` in a set.
2. For `x` from 1 to `n`: skip `x` if banned; stop if `total + x > maxSum`; otherwise add `x` to `total` and count it.
3. Return the count.

## Complexity

- **Time:** O(n + b) for `b` banned values.
- **Space:** O(b) for the set.
