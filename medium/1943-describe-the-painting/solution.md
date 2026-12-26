# 1943. Describe the Painting

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sorting, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/describe-the-painting/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Half-open segments `[start, end)` of a number line are painted, each with a distinct colour value. Describe the result as a list of non-overlapping pieces `[left, right, sum]`, where each piece is covered by one fixed set of colours and `sum` is the total of those colours. Unpainted gaps are left out; the pieces may come in any order.

## Idea

This is a difference array on the coordinates: add `color` at `start`, subtract it at `end`, and a running sum gives the total colour sum on each stretch between consecutive points.

The trap is that the *set* of colours matters, not just the sum. At a point where one segment ends and another begins with the same colour value total (say 5 + 7 ends and 1 + 11 starts), the net change is zero, yet the colour mix changes and the piece must be cut there. So every endpoint has to stay a boundary even when its net change is zero. A map keyed by point keeps the key no matter what the net value is, which solves it; a plain array with "skip zero deltas" would merge the pieces wrongly.

Because colours are distinct, the colour set changes only at endpoints, so endpoints are exactly the boundaries we need.

## Steps

1. For each segment add `color` to `delta[start]` and subtract it from `delta[end]` (creating keys as needed).
2. Walk the points in increasing order with a running `total` and the previous point `prev`.
3. At each point, if `total > 0` emit `[prev, point, total]`; then add the point's delta to `total` and set `prev = point`.

## Complexity

- **Time:** O(n log n) to sort the up to `2n` distinct points.
- **Space:** O(n) for the map and the output.

The sums can reach about 10^14, so C# uses `long` (LeetCode's return type there is a list of `long`).
