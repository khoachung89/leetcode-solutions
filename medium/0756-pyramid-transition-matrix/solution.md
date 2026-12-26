# 756. Pyramid Transition Matrix

**Difficulty:** Medium · **Tags:** Hash Table, String, Backtracking, Bit Manipulation · [Problem on LeetCode](https://leetcode.com/problems/pyramid-transition-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A pyramid is built from coloured blocks: each block sits on two neighbours below it, and only certain (left, right, top) colour triples are allowed. Given the bottom row, decide whether the pyramid can be built all the way to a single block.

## Idea

Group the allowed triples by their bottom pair, so for each pair we know which tops are possible. From a row of length `m`, every possible next row of length `m - 1` comes from choosing one top for each neighbouring pair. Try them with depth-first search, and recurse on each complete next row. Many different paths produce the same row, and whether a row can reach the top depends only on the row itself, so remember the rows that already failed and never explore them twice.

## Steps

1. Build a map from every two-letter pair to the list of letters allowed on top of it.
2. `solve(row)`: a row of length 1 is done; a row in the failed set is a dead end.
3. Otherwise build next rows block by block (backtracking); if any pair has no allowed top, that branch stops. If some complete next row solves, return true.
4. If no next row works, add `row` to the failed set and return false.

## Complexity

- **Time:** exponential in the bottom length `n` in the worst case, O(6^n · n) per expanded row, since a row of length `m` has up to 6^(m-1) next rows; the failed-row memo expands each distinct row once, and with `n <= 6` this stays small.
- **Space:** O(number of stored rows + n) for the memo and recursion.
