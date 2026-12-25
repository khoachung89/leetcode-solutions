# 3810. Minimum Operations to Reach Target Array

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-reach-target-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation picks a value `x`; every position currently holding `x` is overwritten with the target value at that position (the "maximal segments" wording just means all of them at once). Find the fewest operations that turn `nums` into `target`.

## Idea

Look at a single position `i` where `nums[i] != target[i]`. Its value can only change through an operation whose `x` equals its **current** value, and until it changes that value is still `nums[i]`. So the operation with `x = nums[i]` must happen at some point: every distinct value found on a wrong position forces at least one operation.

That bound is also enough. Perform one operation for each such value, in any order. A position never gets a wrong value: an operation either leaves it alone or writes its own target value into it. Positions already holding their target value stay correct even when an operation touches them, because they are rewritten with the same target value. And each wrong position is fixed by the operation of its original value, which still finds it untouched.

So the answer is the number of distinct `nums[i]` over the positions where `nums[i] != target[i]`.

## Steps

1. Put `nums[i]` into a set for every index with `nums[i] != target[i]`.
2. Return the size of the set.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the set.
