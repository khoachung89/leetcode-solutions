# 731. My Calendar II

**Difficulty:** Medium · **Tags:** Array, Binary Search, Design, Segment Tree, Prefix Sum, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/my-calendar-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Like My Calendar I, but a moment may be booked twice; a half-open booking `[start, end)` is refused only if accepting it would leave some moment booked three times. `book` returns whether it was accepted.

## Idea

A moment becomes triple-booked exactly when the new booking covers a moment that is already double-booked. So keep two lists: all accepted bookings, and the stretches where two of them overlap.

- If the new booking meets any double-booked stretch, refuse it.
- Otherwise accept it; its overlap with each earlier booking is now double-booked, so add those intersections to the second list. (None of them was double-booked before, or step one would have refused.)

The intersection of `[a, b)` and `[c, d)` is `[max(a, c), min(b, d))`, non-empty when the left end is smaller than the right end.

## Steps

1. `book(s, e)`: for each double-booked `[a, b)`, if `a < e` and `s < b`, return false.
2. For each booking `[a, b)`, add `[max(a, s), min(b, e))` to the double-booked list when it is non-empty.
3. Add `[s, e)` to the bookings and return true.

## Complexity

- **Time:** O(n) per call, O(n²) over n calls (n is at most 1000).
- **Space:** O(n): the double-booked stretches are pairwise disjoint (a moment in two of them would be booked three times), and their ends are booking ends, so there are fewer than 2n of them.
