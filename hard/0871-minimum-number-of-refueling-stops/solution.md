# 871. Minimum Number of Refueling Stops

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Greedy, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-refueling-stops/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A car drives along a line toward a target, burning one unit of fuel per unit of distance, with an unlimited tank and gas stations at known positions. Find the fewest stations it must stop at to reach the target, or -1 if it cannot.

## Idea

Delay every decision. Drive as far as the current fuel allows and remember every station passed on the way, without committing to any of them. Only when the car would run dry do we "retroactively" refuel at the best station already passed, which is the one with the most fuel. Since the tank has no limit, refuelling at a station we already drove past gives exactly the same reach as having stopped there, so picking the largest passed tank is always at least as good as any other choice. A max-heap gives that largest tank quickly.

## Steps

1. Keep `reach` (the farthest position the fuel taken so far allows), starting at `startFuel`, and a max-heap of passed station fuel.
2. While `reach < target`:
   - Push the fuel of every station whose position is `<= reach` and that is not yet pushed.
   - If the heap is empty, the car is stuck: return -1.
   - Pop the largest fuel, add it to `reach`, count one stop.
3. Return the number of stops.

## Complexity

- **Time:** O(n log n): each station is pushed and popped at most once.
- **Space:** O(n) for the heap.
