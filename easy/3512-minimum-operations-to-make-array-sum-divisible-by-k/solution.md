# 3512. Minimum Operations to Make Array Sum Divisible by K

**Difficulty:** Easy · **Tags:** Array, Math · [Problem on LeetCode](https://leetcode.com/problems/minimum-operations-to-make-array-sum-divisible-by-k/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation decreases any element by 1. Find the fewest operations that make the array's sum divisible by `k`.

## Idea

Every operation lowers the total by exactly one, whichever element is chosen. The total must drop to the nearest multiple of `k` at or below it, which takes `sum % k` operations (the elements are large enough to absorb that many decrements).

## Steps

1. Sum the array.
2. Return `sum % k`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
