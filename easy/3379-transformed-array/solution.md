# 3379. Transformed Array

**Difficulty:** Easy · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/transformed-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a new array where position `i` holds the element reached by moving `nums[i]` steps from `i` around the circular array (right for positive, left for negative, stay for zero).

## Idea

Moving `v` steps around a circle of length `n` from `i` lands on `(i + v) mod n`. The only trap is that `%` keeps the sign in JavaScript, TypeScript and C#, so we use `((i + v) % n + n) % n` there. A value of 0 lands on `i` itself, which is what we want.

## Steps

1. For each index `i`, compute `j = ((i + nums[i]) mod n + n) mod n`.
2. Set `result[i] = nums[j]`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the result.
