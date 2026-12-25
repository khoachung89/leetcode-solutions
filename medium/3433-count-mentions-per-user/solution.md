# 3433. Count Mentions Per User

**Difficulty:** Medium · **Tags:** Array, Math, Sorting, Simulation · [Problem on LeetCode](https://leetcode.com/problems/count-mentions-per-user/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A chat log lists messages and "user went offline" events with timestamps, not necessarily in order. A message can name specific user ids, everyone (`ALL`) or everyone currently online (`HERE`). A user who goes offline comes back automatically 60 time units later. Count how many times each user is mentioned.

## Idea

Replay the log in time order. The one subtlety is ordering at equal timestamps: status changes take effect before messages sent at the same moment, so sort by `(timestamp, offline-before-message)`.

For each user keep `onlineAt[u]`, the time from which the user is online again (0 at the start). An `OFFLINE` event at time `t` sets it to `t + 60`. Then:

- explicit ids: add one per occurrence (the same id may appear several times, and offline users still count);
- `ALL`: everyone gets one, so just keep a counter and add it at the end;
- `HERE`: every user with `onlineAt[u] <= t` gets one.

## Steps

1. Sort events by timestamp, with `OFFLINE` before `MESSAGE` on ties.
2. Walk the events and update `onlineAt` or the mention counts as above.
3. Add the `ALL` counter to every user and return the counts.

## Complexity

- **Time:** O(E log E + E * U), where `U` is the number of users (each `HERE` scans all users) plus the total length of the id lists.
- **Space:** O(E + U).
