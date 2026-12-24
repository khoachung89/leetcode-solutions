# 1125. Smallest Sufficient Team

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Bit Manipulation, Bitmask · [Problem on LeetCode](https://leetcode.com/problems/smallest-sufficient-team/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

There is a list of required skills (at most 16) and a list of people, each with some skills. Pick as few people as possible so that every required skill is held by at least one of them, and return their indexes (any smallest team is accepted, in any order).

## Idea

With at most 16 skills, any set of covered skills fits in a 16-bit mask, so there are at most 65536 "coverage states". Turn each person into the mask of the required skills they have.

Let `size[m]` be the fewest people whose combined skills are exactly `m`. Starting from `size[0] = 0`, adding person `i` to a team with coverage `m` reaches `m | mask[i]` with one more person. Because OR can only add bits, the new mask is never smaller than `m`, so processing masks in increasing numeric order guarantees `size[m]` is final before we extend it. This is a shortest-path / DP over masks where every edge costs 1.

To return the team, remember for each mask the mask it came from and the person added; walk back from the full mask to 0.

Trying every subset of people instead would be 2^60; the trick is to enumerate subsets of the small set (skills), not of the large one (people).

## Steps

1. Map each skill to a bit; build `mask[i]` for each person.
2. Set `size[0] = 0`, everything else infinite.
3. For `m` from 0 to `full`, if reachable, for each person compute `nm = m | mask[i]`; if `nm != m` and `size[m] + 1 < size[nm]`, update `size[nm]`, `prev[nm] = m`, `who[nm] = i`.
4. Walk `m = full`, collecting `who[m]` and moving to `prev[m]`, until `m = 0`.

## Complexity

- **Time:** O(2^m · n) where m is the number of skills and n the number of people (about 4 million steps at the limits).
- **Space:** O(2^m) for the three tables.
