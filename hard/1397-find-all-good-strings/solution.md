# 1397. Find All Good Strings

**Difficulty:** Hard · **Tags:** String, Dynamic Programming, String Matching · [Problem on LeetCode](https://leetcode.com/problems/find-all-good-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the lowercase strings of length `n` that lie between `s1` and `s2` in dictionary order (both ends included) and do not contain `evil` as a substring. Return the count modulo 10^9 + 7.

## Idea

Two independent constraints have to be tracked while a string is built letter by letter:

1. **The bounds** are handled as in "digit DP": remember whether the prefix built so far is still equal to the prefix of `s1` (`tl`) and whether it is still equal to the prefix of `s2` (`th`). While `tl` holds, the next letter cannot go below `s1[i]`; while `th` holds, it cannot go above `s2[i]`. Once a letter is strictly inside the range, that flag drops for good and the letters after it are free.
2. **Avoiding `evil`** only needs to know how much of `evil` is matched at the end of the prefix, a number `j` in `0..m-1`. The KMP prefix function of `evil` gives the next value of `j` after any letter: fall back along borders until the letter extends the match. Reaching `j = m` means `evil` appeared, and that branch is dropped.

The full state is `(j, tl, th)`, at most `4m` states per position, and each moves on with up to 26 letters. Precomputing the transition table `nxt[j][c]` makes every step O(1). Counts are summed modulo 10^9 + 7; after `n` positions every remaining state is a good string.

Why KMP and not just "last few letters": a naive check of the last `m` letters would need the letters themselves in the state (26^m possibilities). The matched length summarises everything that matters, because KMP guarantees the longest suffix that is a prefix of `evil` is enough to continue matching.

## Steps

1. Build the prefix function of `evil` and the table `nxt[j][c]` for `j < m` and 26 letters.
2. `dp[0][tl=1][th=1] = 1`.
3. For each position `i`: for each state with a non-zero count, try letters from `lo` (`s1[i]` if `tl`, else `a`) to `hi` (`s2[i]` if `th`, else `z`); compute `nj = nxt[j][c]`, skip if `nj == m`, otherwise add the count to state `(nj, tl && c == lo, th && c == hi)`.
4. Return the sum of all states after `n` positions.

## Complexity

- **Time:** O(n * m * 26) plus O(m^2 * 26) worst case to build the table (small for `m <= 50`).
- **Space:** O(m * 26) for the table and O(m) for the DP layers.
