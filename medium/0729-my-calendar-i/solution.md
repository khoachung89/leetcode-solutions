# 729. My Calendar I

**Difficulty:** Medium · **Tags:** Array, Binary Search, Design, Segment Tree, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/my-calendar-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a calendar that takes half-open bookings `[start, end)` one at a time and accepts a booking only if it shares no moment with any booking accepted before; `book` returns whether it was accepted.

## Idea

The accepted bookings never overlap, so sorted by start they are also sorted by end. A new booking can only clash with its two neighbours in that order: the last booking starting at or before it, and the first booking starting after it. Anything further left ends even earlier, anything further right starts even later. Binary search finds the position; two comparisons decide.

Half-open intervals make touching bookings fine: `[10, 20)` and `[20, 30)` do not overlap, so the tests are strict `>` and `<`.

## Steps

1. Keep two parallel lists `starts` and `ends`, sorted by start.
2. `book(s, e)`: let `i` be the number of bookings with start `<= s` (binary search).
3. If the booking before (`i - 1`) ends after `s`, or the booking at `i` starts before `e`, return false.
4. Insert `(s, e)` at `i` and return true.

## Complexity

- **Time:** O(log n) to search plus O(n) to insert into a list (an ordered-set / balanced tree makes the insert O(log n) too); with at most 1000 calls this is tiny.
- **Space:** O(n) for the accepted bookings.
