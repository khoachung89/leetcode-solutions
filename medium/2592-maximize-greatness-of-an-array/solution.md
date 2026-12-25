# 2592. Maximize Greatness of an Array

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximize-greatness-of-an-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may rearrange the array into a permutation `perm`. Count the positions where `perm[i] > nums[i]` and return the largest count you can reach.

## Idea

Positions do not matter, only pairs: each original value is paired with one value of the same multiset, and we want as many pairs as possible where the partner is strictly bigger. Sort the values. Walk through them in increasing order as candidate partners while a second pointer marks the smallest value still waiting for a bigger partner. If the current value beats the waiting one, pair them and move the pointer; otherwise the current value is useless as a partner for anything still waiting (they are all at least as big), and it simply joins the waiting queue. Beating the smallest waiting value first is the classic greedy choice: it never wastes a large value on a target a smaller one could beat.

## Steps

1. Sort a copy of the array.
2. `matched = 0`.
3. For each value `x` in sorted order, if `x > arr[matched]`, increment `matched`.
4. Return `matched`.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the sorted copy.
