# 3898. Find the Degree of Each Vertex

**Difficulty:** Easy · **Tags:** Array, Graph Theory, Matrix · [Problem on LeetCode](https://leetcode.com/problems/find-the-degree-of-each-vertex/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given the 0/1 adjacency matrix of an undirected graph without self-loops, return the number of edges at each vertex.

## Idea

Row `i` of the matrix has a 1 exactly for each neighbour of vertex `i`, so the degree is the sum of that row.

## Steps

1. For each row, add up its entries.
2. Return the list of row sums.

## Complexity

- **Time:** O(n²) to read the matrix.
- **Space:** O(n) for the answer.
