# 1144. Decrease Elements To Make Array Zigzag

**Difficulty:** Medium · **Tags:** Array, Greedy · [Problem on LeetCode](https://leetcode.com/problems/decrease-elements-to-make-array-zigzag/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

One move lowers any element by 1. Find the fewest moves that make the array alternate strictly up and down (either starting with a rise or starting with a fall).

## Idea

A zigzag has two shapes: either every even index is a "valley" (smaller than its neighbours) or every odd index is. Fix one shape. Since we may only decrease, it never helps to lower a peak (that would only make its neighbouring valleys need to go lower), so we touch only the valleys. A valley at `i` must end up at `min(neighbours) - 1`, which costs `max(0, nums[i] - min(neighbours) + 1)`, and the valleys are independent because their neighbours (the peaks) stay unchanged. Compute both shapes and take the cheaper one.

## Steps

1. Keep `cost[0]` and `cost[1]`, the cost of making the even or the odd indexes valleys.
2. For each index `i`, take `min` of its existing neighbours (a missing neighbour counts as infinity).
3. Add `max(0, nums[i] - min + 1)` to `cost[i % 2]`.
4. Return `min(cost[0], cost[1])`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
