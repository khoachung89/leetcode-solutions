# 1504. Count Submatrices With All Ones

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming, Stack, Matrix, Monotonic Stack · [Problem on LeetCode](https://leetcode.com/problems/count-submatrices-with-all-ones/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given a grid of 0s and 1s, count the rectangular blocks (submatrices) that contain only 1s.

## Idea

Count every rectangle once, by its bottom-right corner. Fix a row and let `h[j]` be how many consecutive 1s end at this row in column `j` (the histogram trick from Maximal Rectangle). A rectangle with bottom-right corner `(row, j)` and left edge `l` can be as tall as `min(h[l..j])`, so the count for corner `j` is the sum of those minimums over all `l <= j`.

That sum has a recurrence. Let `p` be the nearest column left of `j` with `h[p] < h[j]`. For every `l` in `p+1..j` the minimum is `h[j]`, giving `h[j] * (j - p)`. For `l <= p` the minimum is the same as it would be for corner `p`, so those rectangles number `cnt[p]`. Hence `cnt[j] = cnt[p] + h[j] * (j - p)`, and a monotonic stack of increasing heights finds `p` in amortised O(1).

## Steps

1. Keep `h`, the per-column run of 1s, updated row by row (reset to 0 on a 0).
2. For each row, sweep the columns with a stack of indexes whose heights strictly increase:
   - pop while the top's height is `>= h[j]`;
   - if the stack is empty, `cnt[j] = h[j] * (j + 1)`; otherwise with top `p`, `cnt[j] = cnt[p] + h[j] * (j - p)`;
   - push `j` and add `cnt[j]` to the total.
3. Return the total.

## Complexity

- **Time:** O(m · n): each column is pushed and popped at most once per row.
- **Space:** O(n) for `h`, `cnt` and the stack.
