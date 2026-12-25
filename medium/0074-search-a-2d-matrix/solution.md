# 74. Search a 2D Matrix

**Difficulty:** Medium · **Tags:** Array, Binary Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/search-a-2d-matrix/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each row of the matrix is sorted in increasing order, and every row starts with a value larger than the last value of the row above. Report whether a target value occurs in the matrix, in logarithmic time.

## Idea

Those two properties together mean that reading the matrix row after row gives one sorted sequence of `m · n` numbers. We do not need to build that sequence: the flat position `k` lives at row `k / n`, column `k % n` (integer division). So ordinary binary search over `[0, m · n - 1]` works directly on the matrix.

```
 1  3  5  7        flat: 1 3 5 7 10 11 16 20 23 30 34 60
10 11 16 20        index 6 -> row 6 / 4 = 1, col 6 % 4 = 2 -> 16
23 30 34 60
```

An equivalent approach is two binary searches: first find the last row whose first value is `<= target`, then search inside that row. Both are O(log(m · n)).

## Steps

1. `lo = 0`, `hi = m · n - 1`.
2. While `lo <= hi`:
   - `mid = (lo + hi) / 2`, `value = matrix[mid / n][mid % n]`.
   - Equal: return true. Smaller than target: `lo = mid + 1`. Larger: `hi = mid - 1`.
3. Return false.

With at most 100 × 100 cells, `m · n` and `lo + hi` stay far from integer overflow.

## Complexity

- **Time:** O(log(m · n)).
- **Space:** O(1).
