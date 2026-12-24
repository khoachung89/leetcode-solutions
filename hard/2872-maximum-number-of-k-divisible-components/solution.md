# 2872. Maximum Number of K-Divisible Components

**Difficulty:** Hard · **Tags:** Tree, Depth-First Search · [Problem on LeetCode](https://leetcode.com/problems/maximum-number-of-k-divisible-components/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A tree has a value on every node, and the total of all values is a multiple of k. Remove some edges so that every resulting component has a value sum divisible by k, and return the largest number of components you can get.

## Idea

Root the tree anywhere. Look at the edge between a node `u` and its parent: removing it separates exactly the subtree of `u`. That cut is allowed only if the subtree sum of `u` is divisible by k (the other side then is too, because the total is). And cutting every such edge at once is always valid: each component is a subtree minus some divisible subtrees, so its sum is still divisible.

So the answer is simply the number of nodes whose subtree sum is divisible by k (the root always counts, giving the last component). Only sums modulo k matter, which keeps the numbers small.

A node whose subtree sum is divisible adds 0 to its parent modulo k, so it does not matter whether we pass it up or not.

## Steps

1. Build the adjacency list and get a BFS order from node 0 with each node's parent (iterative, so deep trees do not overflow the stack).
2. Set `rem[u] = values[u] % k`.
3. Walk the order backwards (children before parents). If `rem[u] == 0`, count a component; otherwise add `rem[u]` to the parent's `rem`, modulo k.
4. Return the count.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the adjacency list and the order.
