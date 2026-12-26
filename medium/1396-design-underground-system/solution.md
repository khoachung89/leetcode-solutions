# 1396. Design Underground System

**Difficulty:** Medium · **Tags:** Hash Table, String, Design · [Problem on LeetCode](https://leetcode.com/problems/design-underground-system/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a class that records passengers entering and leaving stations (by card id, station and time) and, on request, returns the average travel time of all completed trips from one given station to another. Direction matters: A to B and B to A are different routes.

## Idea

Two separate pieces of state are needed:

- **Open trips:** a map from card id to `(start station, check-in time)`. A card is in at most one trip at a time, so a check-out can look up and remove its entry.
- **Route statistics:** a map from the ordered pair `(start, end)` to a running `(total time, trip count)`.

Storing only the running sum and count, not every trip, makes the average query O(1): `total / count`. The route key must keep the order of the two stations; in JavaScript/TypeScript a string such as `"start,end"` works because station names are letters and digits only, while Python and C# use a tuple.

## Steps

1. `checkIn(id, station, t)`: store `active[id] = (station, t)`.
2. `checkOut(id, station, t)`: take and remove `(start, t0) = active[id]`; add `t - t0` to the total of route `(start, station)` and increment its count.
3. `getAverageTime(a, b)`: return `total / count` for route `(a, b)` as a floating-point number.

## Complexity

- **Time:** O(1) average per call (plus hashing the station names).
- **Space:** O(P + R), where P is the number of passengers currently travelling and R the number of distinct routes seen.
