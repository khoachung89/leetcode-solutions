# 4080. Design Bus Seat Booking System

**Difficulty:** Medium · **Tags:** Hash Table, String, Design · [Problem on LeetCode](https://leetcode.com/problems/design-bus-seat-booking-system/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
A bus has rows of four seats A-B-C-D. Booking costs 1 second, except a window seat (A or D) whose neighbouring middle seat (B or C) is already booked, which costs 3. Support toggling a seat (book or free it), the total cost of the currently booked seats in the order they were actually booked, and the smallest possible total for the same set of seats.

## Idea
A seat's cost is frozen when it is booked, so store it per seat: booking adds it to a running total, freeing subtracts it. For the minimum, note that the only expensive event is "window after its middle neighbour"; booking all window seats first avoids it every time, so the minimum is simply 1 second per booked seat.

## Steps
1. Keep `cost[row][seat]` (0 = free), a running `total` and a `booked` counter.
2. `toggle`: if the seat is booked, subtract its cost and clear it. Otherwise its cost is 3 for A with B booked or D with C booked, else 1; store it and add it.
3. `getTotalTime` returns `total`; `getMinTime` returns `booked`.

## Complexity
- **Time:** O(1) per call (plus parsing the seat label).
- **Space:** O(n).
