# 3715. Sum of Perfect Square Ancestors

**Difficulty:** Hard · **Tags:** Array, Hash Table, Math, Tree, Depth-First Search, Counting, Number Theory · [Problem on LeetCode](https://leetcode.com/problems/sum-of-perfect-square-ancestors/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A tree rooted at node 0 has a value on every node. For each node, count the ancestors whose value times the node's value is a perfect square, and return the total of these counts over all nodes.

## Idea

Write each value as (square) × (square-free part), where the square-free part, its **kernel**, is the product of the primes that appear an odd number of times. A product `a * b` is a perfect square exactly when every prime has an even total exponent, i.e. when `a` and `b` have the **same kernel**. So the question becomes: for each node, how many ancestors share its kernel?

During a DFS the ancestors of the current node are exactly the nodes on the stack, so keep a counter `count[kernel]` for the current root path: on entering a node add `count[kernel(node)]` to the answer and increment it; on leaving, decrement it. Kernels come from a smallest-prime-factor sieve. The DFS is iterative because the tree can be a path of `10^5` nodes.

## Steps

1. Sieve smallest prime factors up to `max(nums)` and compute each node's kernel (multiply the primes with odd exponent).
2. Build the adjacency list.
3. Iterative DFS from node 0 with enter/exit events: on enter, `total += count[k]`, then `count[k] += 1`; on exit, `count[k] -= 1`.
4. Return `total` (64-bit: it can exceed `2^31`).

## Complexity

- **Time:** O(M log log M + n log M), where `M = max(nums)`.
- **Space:** O(M + n)
