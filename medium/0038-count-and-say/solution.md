# 38. Count and Say

**Difficulty:** Medium · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/count-and-say/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The sequence starts with `"1"`, and each next term is made by reading the previous term aloud as groups of equal digits ("one 1" → `"11"`, "two 1s" → `"21"`, …). Return the `n`-th term.

## Idea

"Reading aloud" is exactly **run-length encoding**: split the string into maximal runs of the same digit and replace each run by its length followed by the digit. So we start from `"1"` and apply run-length encoding `n - 1` times.

`1 → 11 → 21 → 1211 → 111221 → 312211 → …`

## Steps

1. `s = "1"`.
2. Repeat `n - 1` times:
   - Walk `s` with index `i`. Move a second index `j` forward while `s[j] == s[i]`; the run length is `j - i`.
   - Append `str(j - i)` and `s[i]` to a builder, then jump `i = j`.
   - Replace `s` with the built string.
3. Return `s`.

Collect pieces in a list or `StringBuilder` and join once per term; adding to an immutable string inside the loop would copy it again and again.

## Complexity

- **Time:** O(L₁ + L₂ + … + Lₙ), the total length of all terms generated. Terms grow by roughly 30% each step, so this is dominated by the last term's length.
- **Space:** O(Lₙ) for the current and next term.
