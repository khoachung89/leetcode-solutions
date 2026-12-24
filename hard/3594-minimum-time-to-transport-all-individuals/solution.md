# 3594. Minimum Time to Transport All Individuals

**Difficulty:** Hard · **Tags:** Array, Bit Manipulation, Graph Theory, Heap (Priority Queue), Shortest Path, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/minimum-time-to-transport-all-individuals/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Up to 12 people cross a river with a boat holding at most `k`. A crossing takes the slowest rower's time multiplied by the current stage's factor, and the stage then moves forward by the floor of that time (modulo `m`). While people remain at the camp, someone on the far side must row back alone, with the same rule for time and stage. Return the least total time, or `-1` if everyone can never get across.

## Idea

The whole situation is captured by three things: who is still at the camp (a bitmask), the stage, and which side the boat is on. Times are non-negative, so the cheapest way to finish is a shortest path over these states, which Dijkstra finds:

- boat at the camp: send any non-empty subset of the people there with at most `k` members (enumerate submasks of the mask);
- boat on the far side: any one person there rows back.

Splitting the forward trip and the return into two states keeps the edges small. Precompute the slowest time of every subset. The first time a state with an empty camp is popped, its distance is the answer. If `k = 1` and more than one person waits, the far side is always left alone again, so no finishing state is reachable and the answer is `-1`.

## Steps

1. Precompute `slowest[mask]` and the size of each mask.
2. Dijkstra from `(all people, stage 0, camp side)`.
3. Relax forward trips (submasks of size `<= k`) and return trips (one person) with the stage rule.
4. Return the distance when the camp mask becomes 0, or `-1`.

## Complexity

- **Time:** O(m * 3^n * log) in the worst case for the submask enumeration; about a few million edges for `n = 12`.
- **Space:** O(2^n * m).
