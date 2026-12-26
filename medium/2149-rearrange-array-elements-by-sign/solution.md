# 2149. Rearrange Array Elements by Sign

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Simulation · [Problem on LeetCode](https://leetcode.com/problems/rearrange-array-elements-by-sign/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An even-length array holds equally many positive and negative numbers (no zeros). Rearrange it so signs alternate, starting with a positive, while positives keep their original relative order and so do negatives.

## Idea

The final layout is fully determined: the k-th positive goes to index `2k` and the k-th negative to index `2k + 1`. So we only need two write positions into a new array, one walking over even indexes and one over odd indexes, and a single scan of the input that drops each number into the next slot of its sign.

## Steps

1. Create a result array of the same length; set `pos = 0` and `neg = 1`.
2. For each number in order: if positive, write it at `pos` and add 2; otherwise write it at `neg` and add 2.
3. Return the result.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(n) for the output array.
