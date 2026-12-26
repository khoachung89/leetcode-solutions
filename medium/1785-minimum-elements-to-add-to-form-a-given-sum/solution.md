# 1785. Minimum Elements to Add to Form a Given Sum

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-elements-to-add-to-form-a-given-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every value in the array lies within `[-limit, limit]`. Find the fewest new values from the same range that must be appended so the array sums to `goal`.

## Idea

Only the gap `d = |goal - sum|` matters. One new element can move the sum by at most `limit` in the needed direction, so at least `ceil(d / limit)` elements are required, and that many suffice: use `limit` (with the right sign) for all but the last, and the remainder for the last. The only trap is size: the sum can reach about 10^11, beyond a 32-bit integer.

## Steps

1. Compute the sum in a 64-bit integer.
2. `d = |goal - sum|`.
3. Return `(d + limit - 1) / limit`.

## Complexity

- **Time:** O(n) for the sum.
- **Space:** O(1).
