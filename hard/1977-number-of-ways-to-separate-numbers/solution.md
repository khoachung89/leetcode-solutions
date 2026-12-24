# 1977. Number of Ways to Separate Numbers

**Difficulty:** Hard · **Tags:** String, Dynamic Programming, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/number-of-ways-to-separate-numbers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A digit string was made by writing a non-decreasing list of positive integers (none with a leading zero) back to back. Count how many such lists could have produced the string, modulo `10^9 + 7`.

## Idea

Work from the right. Let `g[i][l]` be the number of valid ways to cut the suffix `num[i:]` when its first number has length **at least** `l`. If the first number is exactly `num[i:i+l]` and the next one starts at `j = i + l`:

- `j = n`: one way (the number is the whole suffix).
- The next number must not be smaller. A longer number is always larger (no leading zeros), so lengths `> l` are fine: that is `g[j][l + 1]`.
- Length exactly `l` is fine too when `num[i:j] <= num[j:j+l]`; then the count is `g[j][l]`.

So `g[i][l] = count(i, l) + g[i][l + 1]`, a suffix sum over lengths, and the answer is `g[0][1]`. A suffix starting with `'0'` has `g = 0`.

Comparing two equal-length substrings naively costs O(n). Instead keep `lcp[j]`, the longest common prefix of `num[i:]` and `num[j:]`: `lcp_i[j] = lcp_{i+1}[j+1] + 1` when `num[i] == num[j]`, else 0. Then `num[i:i+l] <= num[j:j+l]` holds iff `lcp >= l` or the first differing digit is smaller on the left. One array updated in place (ascending `j`) is enough.

## Steps

1. For `i` from `n - 1` down to `0`, update `lcp[j]` for `j > i`.
2. If `num[i] == '0'`, row `g[i]` is all zeros.
3. Otherwise for `l` from `n - i` down to `1` compute `count(i, l)` as above and set `g[i][l] = (count + g[i][l + 1]) mod M`.
4. Return `g[0][1]`.

## Complexity

- **Time:** O(n^2): each `(i, l)` pair and each `(i, j)` LCP entry is done in O(1).
- **Space:** O(n^2) for the triangular table (about `n^2 / 2` 32-bit ints), O(n) for the LCP row.
