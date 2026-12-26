# 2212. Maximum Points in an Archery Competition

**Difficulty:** Medium · **Tags:** Array, Backtracking, Bit Manipulation, Enumeration · [Problem on LeetCode](https://leetcode.com/problems/maximum-points-in-an-archery-competition/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A target has 12 sections worth 0 to 11 points. Alice has already shot, and Bob takes a section only by shooting strictly more arrows into it than she did. Distribute Bob's arrows (all of them) over the sections so that his total is as large as possible, and return the distribution.

## Idea

Only whether Bob wins a section matters, not by how much. Winning section `k` costs exactly `aliceArrows[k] + 1` arrows (fewer loses it, more is waste) and is worth `k` points. So the question is a 0/1 knapsack over 12 items, and 12 items means only `2^12 = 4096` possible sets of won sections: try them all.

For each set (a bitmask), add up its cost and its points; keep the best set whose cost fits in `numArrows`. Then build the answer: `aliceArrows[k] + 1` in every won section, and the unused arrows dumped into section 0, which is worth nothing anyway (dumping them in a won section would also be fine).

## Steps

1. For every mask from 0 to 4095, sum `aliceArrows[k] + 1` and `k` over the set bits `k`.
2. Keep the mask with the highest score among those whose cost is at most `numArrows`.
3. Fill the chosen sections with `aliceArrows[k] + 1` arrows, put the rest in section 0, and return the array.

## Complexity

- **Time:** O(2^12 * 12), a constant (about 49,000 steps) whatever the input.
- **Space:** O(1) apart from the 12-slot answer.

## Tests

Several distributions can reach the best score (spare arrows may go anywhere, and different sets can tie), so the tests use the `archeryPlan` validator: 12 non-negative counts that use exactly `numArrows` arrows and score the maximum, which the validator recomputes by brute force. Extra cases cover a single arrow, Alice owning only section 11, Alice's single arrow in the worthless section 0, every section costing 2 or 3, and 100,000 arrows.
