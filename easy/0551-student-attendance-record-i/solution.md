# 551. Student Attendance Record I

**Difficulty:** Easy · **Tags:** String · [Problem on LeetCode](https://leetcode.com/problems/student-attendance-record-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

An attendance record is a string of `A` (absent), `L` (late) and `P` (present). The student qualifies for an award when the record has fewer than two `A`s in total and never has three or more `L`s in a row. Return whether the student qualifies.

## Idea

Both conditions can be checked in one left-to-right pass with two counters:

- `absences`, the total number of `A` seen so far;
- `lateStreak`, the length of the current run of consecutive `L` (reset to 0 by any other letter).

As soon as `absences` reaches 2 or `lateStreak` reaches 3, the answer is false and we can stop early. (Equivalently: `s.count('A') < 2 and 'LLL' not in s`.)

## Steps

1. Start with both counters at 0.
2. For each character: on `A` increase `absences`; on `L` increase `lateStreak`, otherwise reset it to 0.
3. Return false the moment `absences >= 2` or `lateStreak >= 3`; return true after the loop.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
