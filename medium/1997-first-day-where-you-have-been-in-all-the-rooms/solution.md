# 1997. First Day Where You Have Been in All the Rooms

**Difficulty:** Medium · **Tags:** Array, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/first-day-where-you-have-been-in-all-the-rooms/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rooms `0..n-1` are visited one per day starting in room 0 on day 0. After a visit that makes a room's visit count odd you jump back to a room `nextVisit[i] <= i`; after an even count you move on to `i + 1`. Return the first day on which every room has been visited, modulo 10^9 + 7.

## Idea

Simulation can take exponentially many days. Let `first[i]` be the day we first enter room `i`. Rooms are entered in order, so the answer is `first[n - 1]`.

Key observation: the first time we stand in room `i`, every room before it has an even visit count (we only move forward from a room after an even visit). Entering `i` makes its count odd (1), so the next day we are in room `j = nextVisit[i]`, and its count becomes odd, exactly as when we first entered `j` on day `first[j]`, with every room in between at an even count again. So the walk from `j` back to `i` repeats the original walk from `first[j]` to `first[i]`: it takes `first[i] - first[j]` days. Now room `i` has an even count and we step to `i + 1`:

`first[i + 1] = first[i] + 1 + (first[i] - first[j]) + 1 = 2 · first[i] - first[nextVisit[i]] + 2`.

## Steps

1. `first[0] = 0`.
2. For `i` from 0 to `n - 2`: `first[i + 1] = (2 · first[i] - first[nextVisit[i]] + 2) mod M`, keeping the value non-negative.
3. Return `first[n - 1]`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the `first` array.
