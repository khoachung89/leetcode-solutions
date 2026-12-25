# 2811. Check if it is Possible to Split Array

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/check-if-it-is-possible-to-split-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You may repeatedly cut a piece of the array (of length at least 2) into two parts, as long as each new part either has length 1 or sums to at least `m`. Decide whether the array can be broken down to single elements.

## Idea

An interval DP over all cut points works, but there is a much shorter argument.

- Arrays of length 1 or 2 always succeed: a length-2 piece splits into two singletons, which are always allowed.
- For a longer array, think about the very last cut that produces singletons from a piece of length 3 or more: just before the end, some piece of length 2 must exist on its own, and it was only allowed if its sum is at least `m`. So an adjacent pair with sum ≥ `m` is necessary.
- It is also sufficient: if `nums[i] + nums[i+1] >= m`, peel elements off the ends one at a time. Every remaining piece still contains that pair, so its sum is at least `m` and each cut is legal, until only the pair is left.

So the answer is: length ≤ 2, or some adjacent pair sums to at least `m`.

## Steps

1. If `n <= 2`, return true.
2. Return whether any `nums[i] + nums[i+1] >= m`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
