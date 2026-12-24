# 2532. Time to Cross a Bridge

**Difficulty:** Hard · **Tags:** Array, Heap (Priority Queue), Simulation · [Problem on LeetCode](https://leetcode.com/problems/time-to-cross-a-bridge/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`k` workers start on the left bank and must fetch `n` boxes from the right bank over a one-lane bridge. Worker `i` needs `time[i] = [right, pick, left, put]` minutes to cross rightwards, pick up a box, cross back and put the box down. The bridge carries one worker at a time, and fixed rules decide who goes next. Return the minute at which the last box arrives on the left bank.

## Idea

The rules are deterministic, so the job is a careful **event simulation**. Workers are in one of four places, and each place gets a priority queue:

- `waitLeft`, `waitRight`: workers standing at either end of the bridge. The one that goes first is the *least efficient*: larger `right + left`, ties broken by the larger index (a max-heap on `(right + left, i)`).
- `busyLeft`, `busyRight`: workers putting or picking a box, keyed by the minute they finish (a min-heap).

The bridge is the single shared resource, so the simulation only has to ask "who uses the bridge next?":

1. At the current minute, move every worker whose task is done into the waiting queue on their side.
2. If anyone waits on the right, the least efficient of them crosses left (returning workers always have priority).
3. Otherwise, if some box has not yet been claimed by a worker and someone waits on the left, the least efficient of them crosses right; that worker claims one box (`n -= 1`). Counting boxes when a worker *leaves* the left bank stops extra workers from crossing for boxes that are already taken.
4. Otherwise the bridge is idle: jump straight to the next finishing time among the busy workers.

The answer is the arrival time of the crossing that brings the last box: a right-to-left crossing after which no box is unclaimed and nobody is waiting or working on the right side. The final `put` does not count.

## Steps

1. Push every worker into `waitLeft`; `now = 0`.
2. Loop: release finished workers from `busyLeft` / `busyRight` (finish time `<= now`) into `waitLeft` / `waitRight`.
3. If `waitRight` is not empty: pop worker `i`, `now += left_i`; if `n == 0` and both `waitRight` and `busyRight` are empty, return `now`; else push `(now + put_i, i)` into `busyLeft`.
4. Else if `n > 0` and `waitLeft` is not empty: pop `i`, `now += right_i`, `n -= 1`, push `(now + pick_i, i)` into `busyRight`.
5. Else set `now` to the smallest finish time in `busyLeft` and `busyRight`.

## Complexity

- **Time:** O((n + k) log k): every box causes a constant number of heap operations, each O(log k), and idle jumps never outnumber them.
- **Space:** O(k) for the four heaps.
