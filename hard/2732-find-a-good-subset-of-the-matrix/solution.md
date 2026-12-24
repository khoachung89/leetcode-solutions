# 2732. Find a Good Subset of the Matrix

**Difficulty:** Hard · **Tags:** Array, Hash Table, Bit Manipulation, Matrix · [Problem on LeetCode](https://leetcode.com/problems/find-a-good-subset-of-the-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a 0/1 matrix with many rows but at most five columns, pick a non-empty set of rows such that in every column the picked rows contain at most half (rounded down) ones. Return the chosen row indexes in increasing order, or an empty list if no such set exists.

## Idea

Small sets are easy to judge:

- **One row** (`floor(1/2) = 0`): it must be all zeros.
- **Two rows** (`floor(2/2) = 1`): no column may hold two ones, so the rows' bitmasks must have AND 0.

The key fact is that if no set of size 1 or 2 is good, no larger set is good either. This is a known result whose proof is a case analysis that relies on there being at most five columns. The smallest case shows the flavour: three rows can have at most one 1 per column between them, so any two of them are already disjoint, and that pair alone is a good set. So the search reduces to single rows and pairs.

Because there are at most `2^5 = 32` different rows, remember for each bitmask the first row that has it and compare all pairs of distinct masks: at most 32 x 32 checks, no matter how many rows there are.

## Steps

1. For each row, build its bitmask. If it is 0, return `[i]`.
2. Store the first index of every mask in a map.
3. For every pair of stored masks `a`, `b` with `a & b == 0`, return the two indexes sorted.
4. Otherwise return `[]`.

## Complexity

- **Time:** O(m * n + 4^n) where n <= 5, so O(m * n) in practice.
- **Space:** O(2^n) for the map of masks.
