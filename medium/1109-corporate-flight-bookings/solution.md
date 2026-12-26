# 1109. Corporate Flight Bookings

**Difficulty:** Medium · **Tags:** Array, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/corporate-flight-bookings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Flights are numbered `1..n`. Each booking reserves the same number of seats on every flight in a range `[first, last]`. Return the total seats reserved on each flight.

## Idea

Adding a value to a whole range one cell at a time costs the length of the range, O(n * bookings) in total. Instead record only where the total **changes**: in a difference array, add `seats` at `first` and subtract it just after `last`. A running sum over the difference array then rebuilds every flight's total in one pass, because each booking contributes exactly inside its range.

## Steps

1. `diff` of size `n + 1`, all zero (the extra slot absorbs `last = n`).
2. For each booking: `diff[first - 1] += seats`, `diff[last] -= seats` (0-based indexes).
3. Running sum over `diff[0..n-1]` gives the answer.

## Complexity

- **Time:** O(n + number of bookings).
- **Space:** O(n).
