# 3819. Rotate Non Negative Elements

**Difficulty:** Medium · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/rotate-non-negative-elements/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Negative numbers are pinned in place. The non-negative numbers, read left to right, are rotated cyclically to the left by `k` and written back into the slots that held non-negative values.

## Idea

Pull the non-negative values into their own list. A left rotation by `k` of a list of length `p` is the same as a rotation by `k mod p`, so the value that lands in the `j`-th free slot is `vals[(k + j) mod p]`. Walk the array once more and fill the free slots in order.

## Steps

1. Collect `vals` = the non-negative elements in order. If it is empty, return a copy.
2. `s = k mod len(vals)`.
3. For each index holding a non-negative value (the `j`-th such index), write `vals[(s + j) mod len(vals)]`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the extracted values and the result.
