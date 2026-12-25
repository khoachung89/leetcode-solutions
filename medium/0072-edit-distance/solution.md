# 72. Edit Distance

**Difficulty:** Medium · **Tags:** String, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/edit-distance/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Find the fewest single-character operations (insert a character, delete a character, or replace one character with another) that turn one word into another.

## Idea

This is the Levenshtein distance. Let `dp[i][j]` be the answer for the first `i` characters of `word1` and the first `j` characters of `word2`. Look at the last characters, `a = word1[i-1]` and `b = word2[j-1]`:

- If `a == b`, they can be kept as they are: `dp[i][j] = dp[i-1][j-1]`.
- Otherwise the last operation in an optimal script is one of:
  - replace `a` with `b`: `1 + dp[i-1][j-1]`,
  - delete `a`: `1 + dp[i-1][j]`,
  - insert `b` at the end: `1 + dp[i][j-1]`.

  Take the minimum.

The borders are `dp[0][j] = j` (insert everything) and `dp[i][0] = i` (delete everything).

```
        ""  r  o  s
    ""   0  1  2  3
    h    1  1  2  3
    o    2  2  1  2
    r    3  2  2  2
    s    4  3  3  2
    e    5  4  4  3   <- "horse" -> "ros" needs 3
```

Each cell needs only its left, upper and upper-left neighbours, so one row plus a saved `diag` value is enough. Before `dp[j]` is overwritten it holds the "up" value; the "up" value of column `j` becomes the "diag" value of column `j + 1`.

## Steps

1. `dp = [0, 1, ..., n]`.
2. For `i` from 1 to `m`:
   - `diag = dp[0]`, then `dp[0] = i`.
   - For `j` from 1 to `n`: save `up = dp[j]`; set `dp[j]` from the rule above; then `diag = up`.
3. Return `dp[n]`.

## Complexity

- **Time:** O(m · n).
- **Space:** O(n) for the rolling row.
