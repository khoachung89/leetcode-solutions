# 732. My Calendar III

**Difficulty:** Hard · **Tags:** Binary Search, Design, Segment Tree, Prefix Sum, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/my-calendar-iii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Bookings `[start, end)` are all accepted. After each one, report the largest number of bookings that cover a single moment so far (the maximum "k" of a k-booking).

## Idea

Turn every booking into two events: `+1` at its start and `-1` at its end. Walking the event times in increasing order with a running sum gives, between two consecutive times, exactly the number of bookings covering that stretch; the answer is the largest running sum. Because intervals are half-open, an end and a start at the same time cancel inside one map entry, which is what we want: touching bookings do not overlap.

Keep the events in a sorted map (time -> net change). Each `book` adds two entries and rescans the map. With at most 400 calls the O(n) rescan is plenty; a lazy segment tree over the time range would make each call O(log C) if the call count were large.

## Steps

1. `delta[start] += 1`, `delta[end] -= 1` in a map kept sorted by time.
2. Walk the map in order, keeping `running += delta[t]` and the maximum of `running`.
3. Return that maximum.

## Complexity

- **Time:** O(n) per call (O(log n) to insert, O(n) to rescan), O(n²) overall.
- **Space:** O(n) for the event map.
