# 2791. Count Paths That Can Form a Palindrome in a Tree

**Difficulty:** Hard · **Tags:** Hash Table, Bit Manipulation, Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/count-paths-that-can-form-a-palindrome-in-a-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A tree rooted at node 0 is given by a parent array, and the edge from each node to its parent carries a lowercase letter. Count the unordered pairs of distinct nodes `u < v` whose path letters can be rearranged into a palindrome.

## Idea

Letters can be rearranged into a palindrome exactly when at most one letter occurs an odd number of times, so only the parity of each letter matters: a 26-bit mask. Let `mask[v]` be the parity mask of the path from the root to `v`. The path `u..v` is the root path of `u` plus that of `v` with the shared part above their lowest common ancestor counted twice; doubling does not change parity, so the path's mask is simply `mask[u] XOR mask[v]`. The pair is good when that XOR has at most one bit set, that is, `mask[u] == mask[v]` or they differ in a single bit. Counting pairs is then a hash-map job: go through the masks one by one and, for each, add how many earlier masks equal it or differ from it in one of the 26 bits.

## Steps

1. Build children lists from `parent` and compute `mask` top-down with a BFS from the root: `mask[v] = mask[parent[v]] XOR bit(s[v])`.
2. Keep a map from mask to how many nodes had it so far.
3. For each node's mask `m`: add `count[m]` and `count[m XOR (1 << b)]` for `b = 0..25`; then increment `count[m]`.
4. Return the total.

## Complexity

- **Time:** O(26 · n).
- **Space:** O(n) for the masks, children lists and the map. The answer can exceed 2^31, so C# returns `long`.
