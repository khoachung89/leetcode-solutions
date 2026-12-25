# 4015. Weighted Sum of a Tree

**Difficulty:** Medium · **Tags:** Array, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/weighted-sum-of-a-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A rooted tree is given as a parent array (root 0) with a value on every node. The root has depth 1 and the height `h` is the largest depth. Each node contributes `value · (h - depth + 1)`, so shallow nodes count more. Return the total.

## Idea

The weight of a node depends on the height of the whole tree, which we only know after seeing every node. So do two passes: first compute every depth (and with it `h`), then add up the weights.

A parent may carry a larger label than its child, so depths cannot be filled in index order. Build child lists and run a BFS from the root instead; it is iterative, so a long chain (depth up to 10^5) cannot overflow a recursion stack.

## Steps

1. Build the list of children of every node from `parent`.
2. BFS from node 0 with `depth[0] = 1`, setting `depth[child] = depth[node] + 1`.
3. `h = max(depth)`.
4. Return `sum(nums[i] · (h - depth[i] + 1))` in 64-bit arithmetic.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the child lists, depths and the BFS queue.
