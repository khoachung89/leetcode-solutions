# 2126. Destroying Asteroids

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/destroying-asteroids/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A planet with a given mass may hit the asteroids in any order. It can destroy an asteroid whose mass is not larger than its own, and then absorbs that asteroid's mass; otherwise the planet is destroyed. Decide whether some order lets it destroy all of them.

## Idea

Destroying an asteroid never hurts: the planet only gets heavier. So if any asteroid can be destroyed right now, the smallest one can, and taking it first leaves the planet at least as heavy as any other choice would. Repeating this argument shows that processing the asteroids in increasing order is optimal; if the planet fails on the smallest remaining asteroid, it fails on every remaining one.

The mass can grow to about `10^5 + 10^5 · 10^5`, beyond 32-bit range, so C# keeps it in a `long`.

## Steps

1. Sort the asteroid masses in increasing order.
2. For each mass `a`: if the planet is lighter than `a`, return `false`; otherwise add `a` to the planet.
3. Return `true`.

## Complexity

- **Time:** O(n log n) for sorting.
- **Space:** O(n) for the sorted copy (O(1) extra if sorting in place).
