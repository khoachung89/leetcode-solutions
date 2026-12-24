# 1. Two Sum

**Difficulty:** Easy · **Tags:** Array, Hash Table · [Problem on LeetCode](https://leetcode.com/problems/two-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the indices of the two entries in an array whose values add up to a target. Exactly one such pair exists.

## Idea

For each number `x`, the partner we need is `target - x`. If we remember every value we have already passed (and where), we can check for the partner in constant time instead of scanning the array again.

## Steps

1. Keep a hash map `seen` from value to index.
2. Walk the array. For element `x` at index `i`, look up `target - x` in `seen`.
3. If it is there at index `j`, return `[j, i]`.
4. Otherwise store `x -> i` and continue.

Storing the value *after* the lookup keeps us from pairing an element with itself, while still handling duplicates such as `[3, 3]`.

## Complexity

- **Time:** O(n), one pass with O(1) average map operations.
- **Space:** O(n) for the map.
