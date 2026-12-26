# 1648. Sell Diminishing-Valued Colored Balls

**Difficulty:** Medium · **Tags:** Array, Math, Binary Search, Greedy, Sorting, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/sell-diminishing-valued-colored-balls/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Each color has some balls in stock, and a ball sells for the number of balls of its color still in stock at that moment. Sell exactly `orders` balls for the largest total, returned modulo 1e9+7.

## Idea
Greedy: always sell from the color with the most balls left. Doing that one ball at a time is far too slow (`orders` can be 1e9), but its overall effect is simple: every color is cut down to a common level `t`. All balls valued above `t` are sold, and the few still missing are sold at price `t`.

The number of balls valued above `t`, `sum(max(0, x - t))`, shrinks as `t` grows, so binary search finds the smallest `t` with that count at most `orders`. For that `t`, the count at `t - 1` exceeds `orders`, which means the leftover orders are fewer than the colors that still have a ball worth `t`, so each leftover sells at exactly `t`.

## Steps
1. Binary search `t` in `[0, max(inventory)]` for the smallest value with `sum(max(0, x - t)) <= orders`.
2. For every `x > t`, add the arithmetic series `t+1 + ... + x = (x + t + 1)(x - t) / 2` and count the `x - t` balls sold.
3. Add `(orders - sold) * t` for the remaining balls.
4. Return the total modulo 1e9+7.

The series can reach about 1e18, so use 64-bit integers (C#) or BigInt (JavaScript/TypeScript) for that part.

## Complexity
- **Time:** O(n log M), where `M` is the largest stock.
- **Space:** O(1) beyond the input.
