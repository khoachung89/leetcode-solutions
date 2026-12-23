# 552. Student Attendance Record II

**Difficulty:** Hard · **Tags:** Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/student-attendance-record-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the strings of length `n` over the letters `A` (absent), `L` (late) and `P` (present) that contain fewer than two `A`s and never three `L`s in a row. Return the count modulo 1e9+7.

## Idea

Whether a record can still be extended depends on only two facts: how many `A`s it has (0 or 1) and how many `L`s it ends with (0, 1 or 2). That gives six states. Building the record one day at a time, each state moves to at most three others, so we only need the six counts for the current length.

## Steps

1. Let `dp[a][l]` be the number of valid records of the current length with `a` absences and `l` trailing lates. Start with the empty record: `dp[0][0] = 1`.
2. Repeat `n` times, building `nxt` from `dp`:
   - appending `P` sends `(a, l)` to `(a, 0)`;
   - appending `L` sends `(a, l)` to `(a, l + 1)` if `l < 2`;
   - appending `A` sends `(0, l)` to `(1, 0)`.
3. Take every sum modulo 1e9+7. The answer is the sum of all six counts.

## Complexity

- **Time:** O(n), six states with three transitions per day.
- **Space:** O(1), two 2 x 3 tables.
