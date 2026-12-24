# 3017. Count the Number of Houses at a Certain Distance II

**Difficulty:** Hard · **Tags:** Graph Theory, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/count-the-number-of-houses-at-a-certain-distance-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Houses `1..n` stand on a line, neighbours joined by a road, plus one extra road between houses `x` and `y`. For every `k` from 1 to `n`, count the ordered pairs of houses whose shortest distance is exactly `k`. With `n` up to 10^5 a BFS from every house is far too slow.

## Idea

Assume `x < y`. If `y - x <= 1` the extra road is useless and the answer is the plain line: `2 * (n - k)` pairs at distance `k`.

Otherwise the graph is a cycle of length `L = y - x + 1` (houses `x..y`) with a left tail `1..x-1` hanging off `x` and a right tail `y+1..n` hanging off `y`. Seen from any house `i`, the houses at each distance form a few **runs of consecutive distances**: one house per distance along each direction it can walk. So for each source we add a handful of intervals "one house at every distance `a..b`" to a difference array, and a prefix sum at the end gives all counts.

For a source on the cycle: the two ways around the cycle give distances `1..floor(L/2)` and `1..floor((L-1)/2)`; the left tail starts after the distance `dx` to `x` and the right tail after the distance `dy` to `y` (each the shorter way around).

For a source on the left tail, `t = x - i` steps from `x`: the houses further left (`1..i-1`), the houses between `i` and `x` (`1..t-1`), `x` itself (`t`), the two arms of the cycle (`t+1..t+floor(L/2)` and `t+1..t+floor((L-1)/2)`), and the right tail through the shortcut (`t+2..t+1+n-y`). The right tail is symmetric.

## Steps

1. Swap so that `x <= y`; return the line answer when `y - x <= 1`.
2. For each house `i`, add its five or six distance intervals to `diff` as described.
3. Prefix-sum `diff` over `1..n`; entry `k` is the number of ordered pairs at distance `k`.

## Complexity

- **Time:** O(n), a constant number of interval updates per house.
- **Space:** O(n) for the difference array.
