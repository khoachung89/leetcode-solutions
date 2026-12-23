# 297. Serialize and Deserialize Binary Tree

**Difficulty:** Hard · **Tags:** String, Tree, Depth-First Search, Breadth-First Search, Design, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/serialize-and-deserialize-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Write two functions: one turns a binary tree into a string, the other turns that string back into a tree with the same shape and values. The string format is up to us; the only requirement is that decoding an encoding gives back the original tree.

## Idea

A list of values alone is ambiguous: `[1, 2]` could be 2 as the left or the right child of 1. What makes a traversal reversible is recording the **missing children** too. With a marker (`#`) for every null child, a level-order (BFS) listing fixes the shape completely:

- serializing: walk the tree with a queue; write a node's value and enqueue both children, or write `#` for an empty slot (and enqueue nothing);
- deserializing: create the root from the first token and keep a queue of nodes whose children are not set yet. For each node taken from the queue, the next two tokens are its left and right child; non-`#` tokens become new nodes that join the queue.

Both directions are iterative, so very deep (chain-shaped) trees cannot overflow the call stack. A preorder encoding with the same `#` marker works just as well and is often written recursively.

Values may be negative, so tokens are separated by commas rather than read character by character. An empty tree encodes to the empty string.

LeetCode's JavaScript and TypeScript versions are two plain functions, `serialize` and `deserialize`; Python and C# use a `Codec` class (C# keeps LeetCode's lower-case method names). The tests are round trips: one codec encodes the tree, a **fresh** codec decodes the string, and the result must equal the input. The string itself is not checked.

## Steps

1. `serialize(root)`: return `""` for no tree. Otherwise BFS from the root; for each dequeued item write `#` if it is null, else write its value and enqueue `left` and `right`. Join with commas.
2. `deserialize(data)`: return null for `""`. Split on commas, build the root from token 0, set `i = 1`.
3. While the queue is not empty: take a node; if `tokens[i]` is not `#`, attach a new left child and enqueue it; do the same with `tokens[i + 1]` on the right; `i += 2`.

## Complexity

- **Time:** O(n) for each direction.
- **Space:** O(n) for the string and the queue.
