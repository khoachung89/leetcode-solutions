# 2528. Maximize the Minimum Powered City

**Difficulty:** Hard · **Tags:** Array, Binary Search, Greedy, Queue, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/maximize-the-minimum-powered-city/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cities stand in a row, each with some power stations. A station serves every city within distance `r`, and a city's power is the number of stations serving it. You may build `k` more stations anywhere. Return the largest possible power of the weakest city.

## Idea

"Maximise the minimum" with a monotone feasibility test calls for binary search on the answer: if every city can reach power `T`, it can also reach anything below `T`.

To test a target `T`, sweep the cities from left to right. When city `i` falls short by `need`, it must get `need` new stations within its range. All cities to its left are already fine, so the best spot is the rightmost one that still covers `i`, namely `i + r`, which also helps the most cities ahead (`i` to `i + 2r`). If the total `need` ever exceeds `k`, `T` is out of reach.

The initial powers come from prefix sums. The added stations are tracked with a difference array: add `need` to a running counter now and subtract it at index `i + 2r + 1`, where its coverage ends. Values reach about `10^10`, so use 64-bit integers.

## Steps

1. Compute every city's initial power with prefix sums.
2. Binary search `T` in `[min power, min power + k]`, rounding the midpoint up.
3. Check `T`: sweep with a running `added` count and a difference array; when city `i` lacks `need`, spend `need` stations (fail if not enough) and record their end at `min(n, i + 2r + 1)`.
4. Return the largest feasible `T`.

## Complexity

- **Time:** O(n log k).
- **Space:** O(n).
