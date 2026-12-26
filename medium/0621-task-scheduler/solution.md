# 621. Task Scheduler

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy, Sorting, Heap (Priority Queue), Counting · [Problem on LeetCode](https://leetcode.com/problems/task-scheduler/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Tasks labelled `A`-`Z` each take one time unit. Two runs of the same label must be separated by at least `n` other units (tasks or idle slots). Find the shortest total time to run every task.

## Idea

Only the counts matter, and the most frequent task sets the shape. If task `A` appears `top` times, its runs split the timeline into `top - 1` frames of length `n + 1` (one `A` plus `n` slots), followed by a final row. Every other task with the same count `top` also needs one slot in that final row, so the lower bound is

`(top - 1) * (n + 1) + numTop`

where `numTop` is how many labels reach `top`. All remaining tasks fit into the gaps of the frames, column by column, without breaking the cooldown. If there are more tasks than gaps, no idle slot is needed at all and the frames just get wider, so the answer is the larger of the formula and `len(tasks)`.

## Steps

1. Count each label.
2. Let `top` be the largest count and `numTop` the number of labels with that count.
3. Return `max((top - 1) * (n + 1) + numTop, len(tasks))`.

## Complexity

- **Time:** O(m) to count m tasks (the alphabet is 26 letters).
- **Space:** O(1): 26 counters.

A simulation with a max-heap of counts also works in O(m log 26), and is the way to go if the actual order must be printed.
