# 420. Strong Password Checker

**Difficulty:** Hard · **Tags:** String, Greedy, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/strong-password-checker/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A password is strong when its length is 6 to 20, it has a lowercase letter, an uppercase letter and a digit, and no character repeats three times in a row. Return the fewest single-character insertions, deletions or replacements that make a given password strong.

## Idea

Count three things: how many character classes are missing, how many replacements would break every run of three or more equal characters (`run // 3` per run), and the length. Then split by length:

- **Too short:** insertions can fix missing classes and runs at the same time, so the answer is `max(missing, 6 - n)`.
- **Right length:** replacements fix both runs and missing classes, so `max(missing, replace)`.
- **Too long:** we must delete `n - 20` characters anyway. Deletions inside runs reduce the replacements needed, and they are most effective on runs whose length is a multiple of 3 (one deletion saves a replacement), then on runs with length % 3 == 1 (two deletions save one), then anywhere (three deletions save one). Spend the deletions greedily in that order.

## Steps

1. Compute `missing` (0 to 3) from the character classes present.
2. Walk the runs of equal characters. For each run of length `L >= 3` add `L // 3` to `replace`, and count runs with `L % 3 == 0` (`mod0`) and `L % 3 == 1` (`mod1`).
3. If `n < 6`, return `max(missing, 6 - n)`; if `n <= 20`, return `max(missing, replace)`.
4. Otherwise let `delete = n - 20` and reduce `replace` by `min(delete, mod0)`, then by `min(remaining, 2 * mod1) // 2`, then by `remaining // 3`.
5. Return `delete + max(missing, replace)`.

## Complexity

- **Time:** O(n), one pass over the password.
- **Space:** O(1).
