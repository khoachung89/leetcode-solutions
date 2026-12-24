# 2851. String Transformation

**Difficulty:** Hard · **Tags:** Math, String, Dynamic Programming, String Matching · [Problem on LeetCode](https://leetcode.com/problems/string-transformation/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One operation cuts a non-empty proper suffix off a string and moves it to the front. Count the sequences of exactly `k` operations that turn `s` into `t`, modulo `10^9 + 7` (`k` can be as large as about `10^15`).

## Idea

Moving a suffix to the front is a rotation. Track only the total rotation `r` modulo `n`: each operation adds some nonzero amount, any of the `n - 1` nonzero values. So the strings themselves no longer matter, only which final rotations equal `t`.

**Which rotations work.** Rotation `i` of `s` equals `t` exactly when `t` occurs at index `i` of `s + s` (for `0 <= i < n`). KMP over `s + s[:-1]` finds them all in O(n).

**How many sequences end at a rotation.** Let `f0(k)` be the number of length-`k` sequences whose total is 0, and `f1(k)` the number for any one particular nonzero total (all nonzero totals are symmetric). Since every step adds a nonzero value,

- `f0(k+1) = (n - 1) * f1(k)`,
- `f1(k+1) = f0(k) + (n - 2) * f1(k)`,

with `f0(0) = 1, f1(0) = 0`. Solving the recurrence gives

- `f0(k) = ((n-1)^k + (n-1) * (-1)^k) / n`,
- `f1(k) = ((n-1)^k - (-1)^k) / n`.

Division by `n` is a multiplication by its inverse modulo the prime (Fermat).

The answer is `f0(k)` if rotation 0 works (that is, `s == t`), plus `f1(k)` times the number of nonzero rotations that work.

## Steps

1. Build the KMP failure function of `t` and scan `s + s[:-1]`; for each full match at start `i`, record shift 0 or count a nonzero shift.
2. Compute `(n-1)^k` by fast power, the sign `(-1)^k`, and `n^{-1} = n^{MOD-2}`.
3. Evaluate `f0` and `f1` and combine as above.

## Complexity

- **Time:** O(n + log k).
- **Space:** O(n) for the failure function.
