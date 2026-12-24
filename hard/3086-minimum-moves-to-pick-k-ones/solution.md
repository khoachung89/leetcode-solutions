# 3086. Minimum Moves to Pick K Ones

**Difficulty:** Hard · **Tags:** Array, Greedy, Sliding Window, Prefix Sum · [Problem on LeetCode](https://leetcode.com/problems/minimum-moves-to-pick-k-ones/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Alice stands at one index of a binary array of her choice and collects a one there for free if there is one. After that she never moves; each move either turns some zero (not under her) into a one, at most `maxChanges` times in total, or slides a one into a neighbouring zero, and a one slid onto her index is collected. Find the fewest moves to collect `k` ones.

## Idea

Price every way of getting one more one, for a fixed standing index `a`:

- the one under Alice: **0** moves;
- a real one at distance `d`: slide it in, **d** moves;
- a created one: create it next to Alice and slide it in, **2** moves.

So real ones at distance 0 or 1 are cheaper than changes, changes are no worse than real ones at distance 2 or more. Two cases follow.

1. **Enough cheap ones.** Let `near` be the longest run of consecutive ones, capped at 3 and at `k`: standing in the middle of such a run gives `near` ones for `near - 1` moves (0 + 1 + 1). If `near + maxChanges ≥ k`, take those and fill the rest with changes: `max(near - 1, 0) + 2 · (k - near)`.
2. **Not enough.** Then every change is used (each costs 2, never worse than a distant one), and `need = k - maxChanges` real ones must be brought in at the cost of their distances. The best set is a block of `need` consecutive ones, and the best place to stand is at its median one; with prefix sums of the positions each window's cost is O(1). Distances 0 and 1 are priced correctly by the same formula. Answer: the cheapest window plus `2 · maxChanges`.

## Steps

1. Compute `near` from the longest run of ones (cap 3, cap `k`).
2. If `near + maxChanges ≥ k`, return `max(near - 1, 0) + 2 · (k - near)`.
3. Otherwise list the positions of the ones and their prefix sums; for each window of `need` consecutive ones, compute the sum of distances to the median.
4. Return the minimum window cost plus `2 · maxChanges`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the positions and prefix sums.
