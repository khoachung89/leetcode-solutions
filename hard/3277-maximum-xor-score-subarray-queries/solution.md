# 3277. Maximum XOR Score Subarray Queries

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/maximum-xor-score-subarray-queries/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The score of an array is found by repeatedly replacing it with the XORs of neighbouring pairs until one number is left. For each query `[l, r]`, return the highest score of any subarray lying inside `nums[l..r]`.

## Idea

Write `f(i, j)` for the score of `nums[i..j]`. One reduction step turns `nums[i..j]` into an array whose first `j - i` entries come from `nums[i..j-1]` and last `j - i` from `nums[i+1..j]`, and XOR is linear, so `f(i, j) = f(i, j - 1) XOR f(i + 1, j)`: the same recurrence as Pascal's triangle, mod 2. With `n <= 2000` all `O(n^2)` values are affordable.

The best score inside `[i, j]` obeys the usual interval recurrence: `best(i, j) = max(f(i, j), best(i, j - 1), best(i + 1, j))`, because any subarray inside `[i, j]` is either the whole range or avoids one end.

Both recurrences only need row `i + 1` to build row `i`, so process `i` from right to left with two arrays updated in place (left to right, `f[j - 1]` is already row `i` while `f[j]` still holds row `i + 1`). Answer each query when its left end `l` is the current row.

## Steps

1. Group queries by `l`.
2. For `i = n - 1` down to `0`: set `f[i] = best[i] = nums[i]`; for `j > i`: `f[j] = f[j - 1] ^ f[j]`, `best[j] = max(f[j], best[j - 1], best[j])`.
3. For each query with left end `i`, record `best[r]`.

## Complexity

- **Time:** O(n^2 + q).
- **Space:** O(n + q).
