# 3147. Taking Maximum Energy From the Mystic Dungeon

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/taking-maximum-energy-from-the-mystic-dungeon/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

You pick a starting index, then keep jumping `k` steps forward until you fall off the end, collecting every value you land on (values may be negative). Return the best total over all starting points.

## Idea

The walk from `i` collects `energy[i]` and then exactly the walk from `i + k`. So the total from `i` is `energy[i] + total(i + k)`, with `total(i) = energy[i]` when `i + k` is past the end. Filling this right to left gives every start in one pass: a suffix sum with stride `k`.

## Steps

1. Copy `energy` into `gain`.
2. For `i` from `n - 1 - k` down to 0, add `gain[i + k]` to `gain[i]`.
3. Return the largest `gain[i]`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the copy (it could be done in place).
