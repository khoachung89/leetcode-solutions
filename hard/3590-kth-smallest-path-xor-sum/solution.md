# 3590. Kth Smallest Path XOR Sum

**Difficulty:** Hard · **Tags:** Array, Tree, Depth-First Search, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/kth-smallest-path-xor-sum/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each node of a rooted tree has a value; a node's path XOR is the XOR of the values from the root down to it. For each query `(u, k)`, among the **distinct** path XORs of the nodes in `u`'s subtree, return the `k`-th smallest, or `-1` if there are fewer than `k`.

## Idea

Path XORs come from one top-down pass. Each query then needs an ordered set of a subtree's values. Building a fresh set per node is O(n^2); instead use **small-to-large (sack / DSU on tree)**:

- solve every light child first and clear what it added;
- solve the heavy child (largest subtree) last and **keep** its values;
- add the light subtrees and the node itself back, answer the node's queries, and clear everything if the node itself is a light child.

Each node is added O(log n) times, since every time it is re-added it moves into a subtree at least twice as big.

For the ordered set use counts per (compressed) value plus a Fenwick tree that marks values with a positive count; the `k`-th present value is a binary descent on the Fenwick tree. Preorder positions make every subtree a contiguous block, so adding a subtree is a simple loop, and an explicit stack replaces recursion.

## Steps

1. Build children lists, path XORs, preorder, subtree sizes and heavy children.
2. Compress the XOR values; keep `cnt[value]` and a Fenwick tree of present values.
3. Run the sack order with an explicit stack and answer queries at their node with the Fenwick `k`-th search.

## Complexity

- **Time:** O(n log^2 n + q log n).
- **Space:** O(n + q).
