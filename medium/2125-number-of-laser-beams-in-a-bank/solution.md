# 2125. Number of Laser Beams in a Bank

**Difficulty:** Medium · **Tags:** Array, Math, String, Matrix · [Problem on LeetCode](https://leetcode.com/problems/number-of-laser-beams-in-a-bank/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A bank floor plan is a list of binary strings, one per row, where `1` marks a security device. A beam joins two devices when they are on different rows and every row strictly between them is empty. Count the beams.

## Idea

Columns do not matter at all; only how many devices each row has. Empty rows are transparent, so after dropping them, beams connect only neighbouring non-empty rows, and every device of one such row pairs with every device of the next. The answer is the sum of `count[r] · count[next r]` over consecutive non-empty rows.

## Steps

1. Keep `prev`, the device count of the last non-empty row seen (initially 0).
2. For each row, count its `1`s as `cur`. If `cur > 0`, add `prev · cur` to the total and set `prev = cur`.
3. Return the total.

## Complexity

- **Time:** O(rows · columns), each character is read once.
- **Space:** O(1).
