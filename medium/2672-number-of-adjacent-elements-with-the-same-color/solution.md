# 2672. Number of Adjacent Elements With the Same Color

**Difficulty:** Medium · **Tags:** Array · [Problem on LeetCode](https://leetcode.com/problems/number-of-adjacent-elements-with-the-same-color/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An array of length `n` starts uncoloured (0). Each query colours one position. After every query, report how many neighbouring pairs share the same non-zero colour.

## Idea

Recounting all pairs per query costs O(n). But recolouring position `i` can only change the two pairs that touch it: `(i - 1, i)` and `(i, i + 1)`. Before the change, remove those pairs from the total if they matched with the old colour; after the change, add them back if they match the new one. The new colour is never 0, so no special case is needed on the add side.

## Steps

1. Keep the colours and a running count `same`.
2. For a query `(i, c)`: for each neighbour `j` of `i`, subtract 1 if the old colour is non-zero and equals `colors[j]`, then add 1 if `colors[j] == c`.
3. Set `colors[i] = c` and record `same`.

## Complexity

- **Time:** O(n + q).
- **Space:** O(n) for the colours.
