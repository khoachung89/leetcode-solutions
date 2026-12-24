# 2092. Find All People With Secret

**Difficulty:** Hard · **Tags:** Depth-First Search, Breadth-First Search, Union-Find, Graph Theory, Sorting · [Problem on LeetCode](https://leetcode.com/problems/find-all-people-with-secret/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Person 0 knows a secret and tells `firstPerson` at time 0. Meetings happen at given times; at a meeting anyone who knows the secret shares it, and sharing is instant, so it can hop through several meetings held at the same moment. Return everyone who knows the secret at the end, in any order.

## Idea

Time matters in one direction only: a meeting can spread the secret only if one side already knows it at that moment. So sort the meetings by time and handle all meetings with the same time together.

Within one time group, the secret flows along connected components of that group's meeting graph. Union-find handles that: union every pair in the group, then anyone connected to person 0 knows the secret. The trick is what happens to the others: a link between two people who did *not* learn the secret must not help later, because at a later time those two are not meeting any more. So after the group, every participant whose root is not person 0's root is reset to a singleton (`parent[x] = x`).

This is safe because, between groups, every set is either person 0's set or a single person, so the only nodes in a non-secret set are participants of the current group.

Making person 0's root win every union keeps the check simple: `find(x) == find(0)`.

## Steps

1. Union `0` and `firstPerson`. Sort the meetings by time.
2. For each block of meetings with equal time: union each pair; then for each participant not in person 0's set, reset its parent to itself.
3. Return every person whose root equals `find(0)`.

## Complexity

- **Time:** O(m log m + (m + n) α(n)), dominated by sorting the `m` meetings.
- **Space:** O(n) for the parent array (plus the sorted copy).
