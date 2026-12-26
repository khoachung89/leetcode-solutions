# 423. Reconstruct Original Digits from English

**Difficulty:** Medium · **Tags:** Hash Table, Math, String · [Problem on LeetCode](https://leetcode.com/problems/reconstruct-original-digits-from-english/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A string is a shuffle of the letters of several English digit words ("zero" to "nine"). Recover the digits and return them in ascending order.

## Idea

Only letter counts matter. Some letters appear in exactly one digit word: `z` only in zero, `w` only in two, `u` only in four, `x` only in six, `g` only in eight. Their counts give those digits directly. Once those are known, more letters become unique: `h` (three, eight), `f` (five, four), `s` (seven, six), `o` (one, zero, two, four), `i` (nine, five, six, eight). Subtract the known digits and every count is determined.

## Steps

1. Count each letter.
2. Set the counts of 0, 2, 4, 6, 8 from `z`, `w`, `u`, `x`, `g`.
3. Derive 3, 5, 7 from `h`, `f`, `s`, then 1 from `o` and 9 from `i`, subtracting digits already found.
4. Output each digit repeated by its count, from 0 to 9.

## Complexity

- **Time:** O(n) to count letters, plus the output length.
- **Space:** O(1) besides the output.
