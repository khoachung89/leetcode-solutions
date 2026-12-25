# 922. Sort Array By Parity II

**Difficulty:** Easy · **Tags:** Array, Two Pointers, Sorting · [Problem on LeetCode](https://leetcode.com/problems/sort-array-by-parity-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array of even length holds exactly as many even values as odd ones. Rearrange it so that every even index holds an even value and every odd index an odd value. Any such arrangement is accepted.

## Idea

Misplaced values come in pairs: the number of odd values sitting at even indexes always equals the number of even values sitting at odd indexes (both halves have the same size). So walk the even indexes with `i`; when `nums[i]` is odd, move a second pointer `j` over the odd indexes until it finds an even value, and swap. Each swap fixes two positions, and `j` only moves forward, so the whole thing is one pass.

## Steps

1. Set `j = 1`.
2. For `i = 0, 2, 4, ...`: if `nums[i]` is odd, advance `j` by 2 while `nums[j]` is odd, then swap `nums[i]` and `nums[j]`.
3. Return `nums`.

## Complexity

- **Time:** O(n), each pointer crosses the array once.
- **Space:** O(1), in place.
