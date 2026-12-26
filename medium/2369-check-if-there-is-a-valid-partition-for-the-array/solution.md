# 2369. Check if There is a Valid Partition For The Array

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/check-if-there-is-a-valid-partition-for-the-array/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Decide whether the array can be cut into consecutive blocks where every block is one of three shapes: two equal values, three equal values, or three values that climb by exactly 1 each step.

## Idea

Whether a prefix can be cut depends only on how its last block looks: it is either the last two elements or the last three. So `dp[i]` (the first `i` elements can be cut) is true when `dp[i - 2]` is true and the last two form a pair, or `dp[i - 3]` is true and the last three form an equal or a consecutive triple. Greedy cuts fail here (for `[1, 1, 1, 2, 3]` grabbing the triple `1, 1, 1` first leaves `2, 3`, a dead end, while `1, 1` then `1, 2, 3` works), which is why we keep every prefix's answer.

## Steps

1. `dp[0] = true`, everything else false.
2. For `i` from 2 to `n`, with `a = nums[i-2]`, `b = nums[i-1]`:
   - if `dp[i-2]` and `a == b`, set `dp[i]`;
   - else if `i >= 3` and `dp[i-3]` and, with `c = nums[i-3]`, either `c == a == b` or `c + 1 == a` and `a + 1 == b`, set `dp[i]`.
3. Return `dp[n]`.

Only the last three entries are ever read, so the table can shrink to three booleans.

## Complexity

- **Time:** O(n).
- **Space:** O(n) as written (O(1) with a rolling window).
