# 4012. Count of Unfinished Tasks After Each Shift

**Difficulty:** Medium · **Tags:** Array, Binary Search, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-of-unfinished-tasks-after-each-shift/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Tasks with given durations are worked on in order, shift after shift. Unfinished work carries over into the next shift. When a shift completes the last task, the rest of that shift is thrown away and the next shift starts again from the first task. After each shift, report how many tasks are not fully done (a partly done task counts as unfinished).

## Idea

The whole state is one number: `done`, the total work completed since the last restart. Walking task by task would be too slow (a shift may cover many tasks), but prefix sums of the durations answer "how many tasks are complete after `done` units of work" with one binary search: it is the number of prefix sums `<= done`.

For each shift of length `s`:

- if `done + s` reaches the total work, everything finishes, the answer is 0 and `done` resets to 0;
- otherwise `done += s` and the answer is `n` minus the number of prefix sums `<= done`.

## Steps

1. Build prefix sums of `tasks` (64-bit: the total can reach `10^14`).
2. Keep `done = 0`.
3. For each shift, apply the two cases above and record the answer.

## Complexity

- **Time:** O(n + m log n) for `n` tasks and `m` shifts.
- **Space:** O(n) for the prefix sums (plus the output).
