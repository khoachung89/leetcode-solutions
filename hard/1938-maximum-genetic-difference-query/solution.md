# 1938. Maximum Genetic Difference Query

**Difficulty:** Hard · **Tags:** Array, Hash Table, Bit Manipulation, Depth-First Search, Trie · [Problem on LeetCode](https://leetcode.com/problems/maximum-genetic-difference-query/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Nodes of a rooted tree are labelled by their own index. Each query names a node and a value; answer it with the largest XOR between that value and the label of any node on the path from the query node up to the root (the node itself included).

## Idea

"Largest XOR of a value with something from a set" is the classic binary-trie question: walk the bits from high to low and take the opposite bit whenever the set has it. The hard part is that every query has a different set, namely its own ancestor path.

Answer the queries offline. During a depth-first walk, the nodes currently on the recursion stack are exactly the root-to-node path. Insert a node's label into the trie when the walk enters it and remove it when the walk leaves; each trie node keeps a count of labels passing through, so removal just decrements counts. When the walk stands on a node, the trie holds precisely the set that node's queries need.

## Steps

1. Build child lists from `parents` and find the root. Group the queries by node, keeping their original index.
2. Keep a binary trie over 18 bits (labels and values are below 2^18) with a pass-through count on every trie node.
3. Walk the tree depth-first with an explicit stack of `(node, leaving)` entries, so a chain of 10^5 nodes does not overflow the call stack.
4. On entering a node: insert its label (counts +1), answer every query of that node by walking the trie greedily for the opposite bit (only along trie nodes with a positive count), then push the leave marker and the children.
5. On leaving: remove the label (counts -1).

## Complexity

- **Time:** O((n + q) · 18): every node is inserted and removed once, every query walks 18 levels.
- **Space:** O(n · 18) for the trie, plus O(n + q) for the tree and the grouped queries.
