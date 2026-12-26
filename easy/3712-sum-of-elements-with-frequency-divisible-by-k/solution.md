# 3712. Sum of Elements With Frequency Divisible by K

**Difficulty:** Easy · **Tags:** Array, Hash Table, Counting · [Problem on LeetCode](https://leetcode.com/problems/sum-of-elements-with-frequency-divisible-by-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Add up every element of the array (each copy counted) whose value occurs a number of times that is a multiple of `k`. Return `0` if no value qualifies.

## Idea

The condition depends only on how often a value occurs, so count first. A qualifying value `v` with count `c` adds `v * c` to the sum; the others add nothing.

## Steps

1. Count the occurrences of every value.
2. For each value with `count % k == 0`, add `value * count`.
3. Return the sum.

## Complexity

- **Time:** O(n)
- **Space:** O(n) for the counts.
