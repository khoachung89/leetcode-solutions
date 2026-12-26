# 1530. Number of Good Leaf Nodes Pairs

**Difficulty:** Medium · **Tags:** Tree, Depth-First Search, Binary Tree, DP on Trees · [Problem on LeetCode](https://leetcode.com/problems/number-of-good-leaf-nodes-pairs/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Count the unordered pairs of distinct leaves in a binary tree whose shortest path (in edges) is at most a given `distance`.

## Idea

The path between two leaves turns around at exactly one node: their lowest common ancestor. So every pair can be counted at that node, where one leaf comes from the left subtree and the other from the right. For that we only need to know, for each subtree, how many leaves sit at each depth up to `distance`; deeper leaves can never be part of a good pair. A post-order DFS returns this small histogram for every node.

## Steps

1. `dfs(node)` returns an array `cnt` of size `distance + 1`, where `cnt[d]` is the number of leaves `d` edges below `node`.
2. A null node returns all zeros; a leaf returns `cnt[0] = 1`.
3. For an inner node, get `left` and `right` from its children. A leaf at index `i` in `left` and one at index `j` in `right` are `i + j + 2` edges apart, so add `left[i] * right[j]` whenever `i + j + 2 <= distance`.
4. Shift the two histograms one level down (`cnt[d + 1] = left[d] + right[d]`), dropping anything beyond `distance`, and return it.
5. The running total is the answer.

## Complexity

- **Time:** O(n · distance²), with `distance <= 10` this is effectively linear.
- **Space:** O(h · distance) for the recursion stack and the arrays, `h` being the tree height.
