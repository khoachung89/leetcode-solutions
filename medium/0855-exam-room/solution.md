# 855. Exam Room

**Difficulty:** Medium · **Tags:** Design, Heap (Priority Queue), Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/exam-room/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a class for a row of `n` seats (n up to 10⁹). `seat()` places a new student in the free seat that is as far as possible from the nearest student (lowest seat number on ties; seat 0 when the room is empty) and returns it. `leave(p)` frees seat `p`, which is guaranteed to be taken.

## Idea

The best seat is decided only by the occupied seats next to each free run, so keep the occupied seats in a sorted list. There are three kinds of candidate:
- seat 0, at distance `taken[0]` from the first student;
- the middle `a + (b - a) // 2` of each gap between neighbours `a < b`, at distance `(b - a) // 2` (rounding down picks the lower middle, which is the tie rule);
- seat `n - 1`, at distance `n - 1 - taken[-1]`.

Checking them from left to right and replacing the best only on a strictly larger distance gives the lowest seat on ties. Each call costs O(k) for k students, which is fine for the 10⁴ calls allowed; a heap of gaps with lazy deletion would bring it to O(log k), at the price of much more code.

## Steps

1. Keep `taken`, the sorted list of occupied seats.
2. `seat()`: if `taken` is empty, choose 0. Otherwise start with seat 0 and distance `taken[0]`, then try every gap's middle, then seat `n - 1`, keeping the strictly best. Insert the chosen seat in sorted position and return it.
3. `leave(p)`: binary-search `p` in `taken` and remove it.

## Complexity

- **Time:** O(k) per `seat` and per `leave` (the scan, and the list insert/remove), where k is the number of seated students.
- **Space:** O(k).
