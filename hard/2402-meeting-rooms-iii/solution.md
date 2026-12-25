# 2402. Meeting Rooms III

**Difficulty:** Hard · **Tags:** Array, Hash Table, Sorting, Heap (Priority Queue), Simulation · [Problem on LeetCode](https://leetcode.com/problems/meeting-rooms-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rooms numbered `0..n-1` host meetings in order of their start times. A meeting takes the lowest-numbered room that is free when it starts; if none is free it waits for the room that frees up first (lowest number on a tie) and keeps its original length. Report the room that hosted the most meetings, the lowest number on a tie.

## Idea

Simulate, but answer the two questions the rules ask in O(log n) each:

- *Which free room has the smallest number?* A min-heap of free room numbers.
- *Which busy room frees up first (smallest number on a tie)?* A min-heap of `(end time, room)` pairs.

Before placing a meeting that starts at `s`, every busy room whose end time is `<= s` is moved back to the free heap. Then either a free room exists (take the smallest), or the meeting is delayed: pop the busy room that ends first, and it now ends at `finish + (end - start)`.

The pair ordering `(end time, room)` gives the tie-break for free: among rooms that end at the same moment the lower number comes out first. Note that when a meeting is delayed we do not move rooms through the free heap at all; the earliest-ending room is simply reused.

## Steps

1. Sort the meetings by start time.
2. Put `0..n-1` in the free heap; the busy heap starts empty; `count[room] = 0`.
3. For each meeting `[start, end]`:
   - pop every `(e, r)` with `e <= start` from busy and push `r` into free;
   - if free is not empty, pop the smallest room and push `(end, room)` into busy;
   - otherwise pop `(finish, room)` from busy and push `(finish + end - start, room)`;
   - increment `count[room]`.
4. Return the smallest room with the largest count.

Delays pile up: with up to 10^5 meetings of length up to 5 * 10^5, an end time can reach about 5 * 10^10, beyond a 32-bit integer. C# keeps end times in `long`; the last test case is built so that 32-bit end times give the wrong room.

## Complexity

- **Time:** O(m log m + m log n) for m meetings: the sort plus a constant number of heap operations per meeting (each room enters and leaves the free heap at most once per meeting).
- **Space:** O(n + m) for the heaps, the counts and the sorted copy.
