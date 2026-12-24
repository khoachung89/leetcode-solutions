# 987. Vertical Order Traversal of a Binary Tree

**Difficulty:** Hard · **Tags:** Hash Table, Tree, Depth-First Search, Breadth-First Search, Sorting, Binary Tree · [Problem on LeetCode](https://leetcode.com/problems/vertical-order-traversal-of-a-binary-tree/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Give every node a coordinate: the root sits at row 0, column 0, a left child one row down and one column left, a right child one row down and one column right. Return the node values grouped by column from left to right; inside a column, order by row from top to bottom, and break ties within the same row and column by value.

## Idea

The ordering rule is exactly a lexicographic sort on the triple `(column, row, value)`. So the traversal order does not matter at all: visit every node once, record its triple, sort the triples, and cut the sorted list wherever the column changes.

## Steps

1. Traverse the tree (an explicit stack here) carrying `(row, column)` for each node.
2. Record `(column, row, value)` for each node.
3. Sort the records.
4. Walk the sorted list; start a new group each time the column differs from the previous one, and append the value to the current group.

## Complexity

- **Time:** O(n log n), dominated by the sort.
- **Space:** O(n) for the records and the stack.
