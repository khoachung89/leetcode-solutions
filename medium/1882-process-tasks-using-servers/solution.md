# 1882. Process Tasks Using Servers

**Difficulty:** Medium · **Tags:** Array, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/process-tasks-using-servers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Servers have weights; tasks arrive one per second (task `j` at second `j`) and each lasts a given number of seconds. Waiting tasks are served in arrival order, each by the free server with the smallest weight (smallest index on ties). Return which server runs each task.

## Idea

Simulate with two priority queues:

- `free`: idle servers ordered by `(weight, index)`, which is exactly the pick rule.
- `busy`: running servers ordered by the time they become free.

Keep a current time `t`. Task `j` cannot start before second `j`, so `t = max(t, j)`. Before picking, move every busy server whose release time is `<= t` back into `free`. If `free` is still empty, no server can take the task now: jump `t` straight to the earliest release time (instead of ticking second by second) and release those servers. Since tasks are handled in order and `t` never goes back, the queue of waiting tasks is implicit.

Releasing **all** servers with release time `<= t` before picking matters: a heavy server freed earlier and a light one freed just now are equally available, and the light one must win.

## Steps

1. Put every server into `free` as `(weight, index)`; `busy` starts empty; `t = 0`.
2. For each task `j` with duration `d`:
   1. `t = max(t, j)`; if `free` is empty, `t = max(t, busy.top.time)`.
   2. Pop from `busy` while its top time is `<= t`, pushing those servers into `free`.
   3. Pop the best server from `free`, record it, and push it into `busy` with time `t + d`.
3. Return the recorded servers.

## Complexity

- **Time:** O((n + m) log n), with `n` servers and `m` tasks: each task causes one push and one pop per heap.
- **Space:** O(n + m) for the heaps and the answer.

Release times can exceed 2^31 (2 * 10^5 tasks of up to 2 * 10^5 seconds), so C# keeps time in a `long`.
