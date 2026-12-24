# 4068. Maximize Meeting Earnings with Idle Gaps

**Difficulty:** Hard · **Tags:** Array, Binary Search, Dynamic Programming, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximize-meeting-earnings-with-idle-gaps/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Pick a non-empty set of non-overlapping half-open meetings. You earn each chosen meeting's revenue plus one unit for every unit of idle time between consecutive chosen meetings. Maximise the total.

## Idea
This is weighted interval scheduling with a bonus that depends on the previous chosen meeting. Sort meetings by end time and let `best[i]` be the maximum earnings of a selection whose last meeting is `i`. Either `i` is alone (`revenue_i`), or it follows some `j` with `end_j <= start_i`:

`best[i] = revenue_i + start_i + max over such j of (best[j] - end_j)`.

The term in brackets depends only on `j`, so keep a prefix maximum of `best[j] - end_j` in end order. The compatible meetings are exactly a prefix of the sorted list (ends `<= start_i`), found by binary search; every one of them comes before `i` because its end is at most `start_i < end_i`.

## Steps
1. Sort meetings by end.
2. For each meeting in order, binary-search how many meetings end at or before its start.
3. `best = revenue`, or `revenue + start + pref[count]` if that prefix is non-empty (it is always larger then).
4. Update the answer and `pref[i + 1] = max(pref[i], best - end)`.

All sums use 64-bit integers (they reach about 10^14).

## Complexity
- **Time:** O(n log n).
- **Space:** O(n).
