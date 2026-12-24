# 4095. Count Frequency Staircase Subarrays II

**Difficulty:** Hard · **Tags:** none listed on LeetCode yet · [Problem on LeetCode](https://leetcode.com/problems/count-frequency-staircase-subarrays-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Same as part I (count subarrays whose values, in order of first appearance, occur exactly 1, 2, ..., k times), but with `n` up to 5 * 10^4.

## Idea
A staircase with `k` distinct values has length `k(k+1)/2`, so for a start `left` only the lengths 1, 3, 6, 10, ... matter and `k` is at most about `sqrt(2n)`. For a fixed start, let `q1 < q2 < ...` be the first occurrences at or after `left`; the rank-`j` value starts at `qj`. It must have its `j`-th occurrence (counted from `qj`) at or before the right end `r`, and its `(j+1)`-th occurrence after `r`. With each value's occurrence list and the index of every position in that list, both bounds are O(1) lookups, so a running maximum of the lower bounds and a running minimum of the upper bounds checks every `k` in O(1). Finally `q(k+1)` must lie after `r` so that there are exactly `k` distinct values. The list of first occurrences is kept while sweeping `left` from right to left (move the new position to the front, drop that value's old entry, keep only the first `K + 1`).

## Steps
1. Build occurrence lists per value, each position's index in its list, and its next occurrence.
2. Sweep `left` from `n - 1` down to 0, updating the ordered list of first occurrences (at most `K + 1` entries).
3. For `k = 1, 2, ...` with `r = left + k(k+1)/2 - 1 < n`: look up the rank-`k` value's `k`-th and `(k+1)`-th occurrences, update the running max of lower bounds and min of upper bounds.
4. Stop when the rank-`k` value has fewer than `k` occurrences left or the min upper bound is at most `r` (a larger window would still contain that extra copy).
5. Count `k` when the max lower bound is at most `r` and the next first occurrence lies after `r`.

## Complexity
- **Time:** O(n sqrt(n)).
- **Space:** O(n).
