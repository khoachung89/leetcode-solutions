# 672. Bulb Switcher II

**Difficulty:** Medium · **Tags:** Math, Bit Manipulation, Depth-First Search, Breadth-First Search · [Problem on LeetCode](https://leetcode.com/problems/bulb-switcher-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A row of `n` bulbs starts all on. Four buttons flip all bulbs, the even-numbered ones, the odd-numbered ones, and those numbered `3k + 1`. After exactly `presses` button presses, how many different on/off patterns are possible?

## Idea

Two observations shrink the problem. First, pressing a button twice undoes itself and the order of presses does not matter, so the result only depends on which buttons were pressed an odd number of times: 16 choices. A choice using `c` buttons is reachable with exactly `presses` presses when `c <= presses` and `presses - c` is even (the leftover presses pair up on one button). Second, every button's pattern repeats every 6 bulbs, so bulb `i` behaves like bulb `i + 6`; the first `min(n, 6)` bulbs decide the whole row. So we try the 16 choices on at most 6 bulbs, stored as a bitmask, and count distinct results.

## Steps

1. Build a 6-bit (or `n`-bit) mask of the bulbs each button flips.
2. For each of the 16 subsets of buttons, skip it if it needs more presses than allowed or the leftover count is odd.
3. XOR the masks of the chosen buttons and add the result to a set.
4. Return the size of the set.

## Complexity

- **Time:** O(1): 16 subsets of at most 6 bulbs.
- **Space:** O(1).
