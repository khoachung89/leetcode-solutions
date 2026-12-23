# 668. Kth Smallest Number in Multiplication Table

**Difficulty:** Hard · **Tags:** Math, Binary Search · [Problem on LeetCode](https://leetcode.com/problems/kth-smallest-number-in-multiplication-table/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Picture an `m` by `n` multiplication table (row `i`, column `j` holds `i * j`). Return the value that would sit at position `k` if every entry were listed in ascending order, repeats included.

## Idea

The table can hold 9 * 10^8 entries, so we cannot list them. But for a guessed value `x` it is easy to count how many entries are `<= x`: row `i` contains `i, 2i, ..., n*i`, so it has `min(x // i, n)` of them. That count only grows as `x` grows, so we can binary search on the value itself: the answer is the smallest `x` whose count reaches `k`. That smallest `x` is always a real entry of the table, because the count only changes at table values.

## Steps

1. Search the range `lo = 1`, `hi = m * n` (loop over the shorter side to save work).
2. For `mid`, add up `min(mid // i, n)` over all rows `i`.
3. If the count is at least `k`, the answer is `mid` or smaller: `hi = mid`. Otherwise `lo = mid + 1`.
4. When `lo == hi`, return it.

## Complexity

- **Time:** O(min(m, n) * log(m * n)): one row-by-row count per step of the search.
- **Space:** O(1).
