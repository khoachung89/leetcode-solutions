# 1307. Verbal Arithmetic Puzzle

**Difficulty:** Hard · **Tags:** Array, Math, String, Backtracking · [Problem on LeetCode](https://leetcode.com/problems/verbal-arithmetic-puzzle/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each upper-case letter stands for a different digit. Decide whether some assignment makes the sum of the given words equal the result word, with no multi-digit number starting with 0.

## Idea

Trying every assignment of up to 10 letters is up to 10! ≈ 3.6 million full checks. Instead, do the addition the way it is done by hand: column by column from the rightmost digit, carrying into the next column.

- In one column, assign digits only to the word letters that are still free, adding them to a running total that started with the carry.
- When every word of the column is done, the result letter of that column is **forced**: it must be `total % 10`, and `total / 10` is the carry for the next column. If that letter already has another digit, or the digit is taken, the branch dies immediately.

So a wrong choice is detected at the very next column, not after all letters are assigned, and the result's letters never need to be tried. A quick length check also helps: the sum of the words has as many digits as the longest word or one more, so any other result length is impossible.

## Steps

1. Reject if the result is shorter than the longest word or more than one digit longer.
2. Mark letters that start a word (or the result) of length > 1; they cannot be 0.
3. `dfs(col, row, total)`:
   - if `col` equals the result length, succeed only if `total` (the final carry) is 0;
   - if `row` is past the last word, check or assign the result letter of this column to `total % 10` and recurse on `(col + 1, 0, total / 10)`;
   - if the word is too short for this column, skip it;
   - if its letter has a digit, add it and go to the next row;
   - otherwise try every free digit allowed for that letter, undoing the choice on failure.
4. Return `dfs(0, 0, 0)`.

## Complexity

- **Time:** exponential in the worst case (bounded by 10! assignments), but the per-column check prunes almost every branch early.
- **Space:** O(L · W) recursion depth for result length `L` and `W` words, plus the letter table.
