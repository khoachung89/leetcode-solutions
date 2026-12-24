# 3378. Count Connected Components in LCM Graph

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, Union-Find, Number Theory, Least Common Multiple, Euclidean Algorithm, Greatest Common Divisor · [Problem on LeetCode](https://leetcode.com/problems/count-connected-components-in-lcm-graph/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Indices `i` and `j` are linked when `lcm(nums[i], nums[j])` is at most `threshold`. With distinct values, count the connected components.

## Idea

`lcm(a, b) <= threshold` means some number `L <= threshold` is a multiple of both. So introduce helper nodes `1..threshold` and join each value `a <= threshold` to all of its multiples up to the threshold: two values become connected through `L = lcm(a, b)` exactly when it fits, and connectivity is transitive anyway. Values above the threshold can never be linked to anything. The work is the harmonic sum `threshold/a` over distinct `a`, about `threshold * log(threshold)`.

## Steps

1. Make a union-find over `0..threshold`.
2. For each value `a`: if `a > threshold` count it as its own component; otherwise union `a` with `2a, 3a, ...` up to `threshold`.
3. Count the distinct roots of the values that are at most `threshold` and add the isolated ones.

## Complexity

- **Time:** O(threshold * log(threshold) * alpha) plus O(n).
- **Space:** O(threshold).
