# 3068. Find the Maximum Sum of Node Values

**Difficulty:** Hard · **Tags:** Array, Dynamic Programming, Greedy, Bit Manipulation, Tree, Sorting · [Problem on LeetCode](https://leetcode.com/problems/find-the-maximum-sum-of-node-values/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each operation picks an edge and XORs both of its endpoints with `k`. Maximize the sum of all node values after any number of operations.

## Idea

Applying the operation along every edge of a path XORs the two ends and leaves inner nodes unchanged (they are hit twice). The tree is connected, so any **even-size** set of nodes can be flipped, and only even-size sets: each operation flips two nodes. The edges therefore do not matter. Greedily flip each node that gains from it (`x ^ k > x`). If that set has odd size, fix the parity at minimum cost: either un-flip one gainer or flip one non-gainer, which costs `|x - (x ^ k)|` for that node; take the smallest such cost over all nodes.

## Steps

1. For each value add `max(x, x ^ k)` to the total and count how many prefer the XOR.
2. Track the smallest `|x - (x ^ k)|`.
3. If the count is odd, subtract that smallest difference.

## Complexity

- **Time:** O(n)
- **Space:** O(1)
