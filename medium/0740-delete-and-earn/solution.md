# 740. Delete and Earn

**Difficulty:** Medium · **Tags:** Array, Hash Table, Dynamic Programming · [Problem on LeetCode](https://leetcode.com/problems/delete-and-earn/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each time you take a number you earn its value, but every copy of the values one above and one below it is thrown away. Return the most points you can collect.

## Idea

Once you take one copy of a value `v`, nothing stops you from taking every copy of `v`, so the real decision is per distinct value: take all of `v` (worth `v * count(v)`) or none. Taking `v` forbids `v - 1` and `v + 1`, which are the neighbours on the number line. Laid out by value, this is exactly House Robber: pick non-adjacent buckets to maximise the sum.

## Steps

1. Let `m` be the largest value. Build `points[v] = v * count(v)` for `v` in `0..m`.
2. Run House Robber over `points` with two running values: `take` (best total if `v` is taken) and `skip` (best total if it is not).
3. For each `v`: new `take = skip + points[v]`, new `skip = max(take, skip)`.
4. Return `max(take, skip)`.

## Complexity

- **Time:** O(n + m), where m is the largest value.
- **Space:** O(m) for the buckets.
