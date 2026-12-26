# 2279. Maximum Bags With Full Capacity of Rocks

**Difficulty:** Medium · **Tags:** Array, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-bags-with-full-capacity-of-rocks/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each bag has a capacity and already holds some rocks. With a limited supply of extra rocks to hand out, maximize how many bags end up completely full.

## Idea

Only the gap `capacity - rocks` of each bag matters, and every bag counts the same once full. To fill as many as possible with a fixed budget, always spend on the cheapest gap first: if an optimal answer filled a bag with a larger gap while skipping one with a smaller gap, swapping them would never cost more. So sort the gaps and take them in order until the budget runs out. Bags that are already full have gap 0 and are counted for free.

## Steps

1. Compute `need[i] = capacity[i] - rocks[i]` and sort ascending.
2. Walk the sorted gaps; while the gap fits in the remaining rocks, subtract it and count the bag.
3. Stop at the first gap that does not fit and return the count.

## Complexity

- **Time:** O(n log n) for the sort.
- **Space:** O(n) for the gaps.
