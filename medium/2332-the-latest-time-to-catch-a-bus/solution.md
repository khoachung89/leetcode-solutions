# 2332. The Latest Time to Catch a Bus

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Binary Search, Sorting · [Problem on LeetCode](https://leetcode.com/problems/the-latest-time-to-catch-a-bus/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Buses leave at given times with a fixed capacity; waiting passengers board in order of arrival, and a bus takes anyone who arrived by its departure time until it is full. Find the latest moment you can arrive and still get on a bus, given that you may not arrive at the same moment as any other passenger.

## Idea

Sort both lists and simulate the boarding with one pointer into the passengers. Only the **last** bus matters for the latest time:

- if it leaves with a free seat, arriving exactly at its departure time would work;
- if it is full, you must beat the last passenger who boarded it, so arriving at that passenger's time would put you just ahead of them.

That candidate may collide with an existing passenger's arrival. Then step back one unit at a time; each collision is with the previous boarded passenger in sorted order, and arriving earlier than someone who boarded only makes your place in line better, so the first free time found is the answer.

## Steps

1. Sort `buses` and `passengers`.
2. For each bus, board up to `capacity` passengers with arrival `<= departure`, advancing pointer `j`. Remember the free seats left on the last bus.
3. Candidate: the last bus's time if it had a free seat, else `passengers[j - 1]`.
4. While `j > 0` and `passengers[j - 1]` equals the candidate, decrease both the candidate and `j`.
5. Return the candidate.

## Complexity

- **Time:** O(b log b + p log p) for sorting; the simulation is linear.
- **Space:** O(1) extra (sorting in place; O(log n) sort stack).
