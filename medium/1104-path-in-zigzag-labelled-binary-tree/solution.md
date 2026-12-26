# 1104. Path In Zigzag Labelled Binary Tree

**Difficulty:** Medium · **Tags:** Math, Tree, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/path-in-zigzag-labelled-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An infinite complete binary tree is numbered row by row starting at 1, but every second row is numbered right to left instead of left to right. Given a label, list the labels on the path from the root down to it.

## Idea

In an ordinary heap-numbered tree the parent of `x` is `x / 2`. Row `d` holds exactly the labels `2^d .. 2^(d+1) - 1` in both numberings; zigzag only reverses the order inside a row. Reversing a row maps a label `x` to its **mirror** `start + end - x`. So to climb one level: mirror the label to get its ordinary position, halve it to reach the ordinary parent, and that number is already the mirror of the parent's zigzag label in the row above (the rows alternate direction). In one formula: `parent = (start + end - label) / 2`, where `start`, `end` are the bounds of the current row.

## Steps

1. Find `start`, the largest power of two not above `label` (the first label of its row).
2. Repeat until the label drops below 1: record it, set `end = 2 * start - 1`, `label = (start + end - label) / 2`, `start = start / 2`.
3. Reverse the recorded labels (we collected them bottom-up).

## Complexity

- **Time:** O(log label), one step per row.
- **Space:** O(log label) for the path.
