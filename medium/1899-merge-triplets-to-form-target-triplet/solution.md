# 1899. Merge Triplets to Form Target Triplet

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/merge-triplets-to-form-target-triplet/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Merging two triplets replaces one of them with their position-wise maximum. Starting from a list of triplets, decide whether some sequence of merges can make one triplet exactly equal to a given target.

## Idea

Merging only takes maxima, so any triplet with a coordinate above the target's would push that coordinate past the target forever: such a triplet must never be used. Every other triplet is "safe": merging any number of safe triplets never overshoots. So the best we can do is merge all safe triplets together, and that reaches the target exactly when, for each of the three positions, some safe triplet already holds the target's value there.

## Steps

1. Keep three flags, one per coordinate.
2. For each triplet: skip it if any coordinate exceeds the target's.
3. Otherwise set flag `i` whenever the triplet's coordinate `i` equals the target's.
4. Return true if all three flags are set.

## Complexity

- **Time:** O(n), one pass over the triplets.
- **Space:** O(1).
