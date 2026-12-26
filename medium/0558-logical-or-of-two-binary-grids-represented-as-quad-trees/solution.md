# 558. Logical OR of Two Binary Grids Represented as Quad-Trees

**Difficulty:** Medium · **Tags:** Divide and Conquer, Tree · [Problem on LeetCode](https://leetcode.com/problems/logical-or-of-two-binary-grids-represented-as-quad-trees/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

LeetCode calls the node class `Node`; here it is `QuadNode` (`val`, `isLeaf`, `topLeft`, `topRight`, `bottomLeft`, `bottomRight`).

## What is asked

Two square 0/1 grids of the same size are given as quad-trees. Return the quad-tree of their cell-by-cell OR, in its compact form: no internal node may have four leaf children holding the same value.

## Idea

Work on the two trees directly, never expanding them into grids. A leaf covers a whole square with one value, and OR with a constant is trivial:

- a leaf of **1** makes the whole square 1, whatever the other tree says;
- a leaf of **0** changes nothing, so the answer for that square is the other tree's subtree.

Only when both nodes are internal do we recurse into the four quadrants pairwise. The OR can turn a mixed square uniform (zeros of one tree covered by ones of the other), so after the four recursive calls we check whether they are four leaves with the same value and, if so, collapse them into one leaf. Because every subtree returned is already compact, this one check per level is enough.

## Steps

1. If tree 1 is a leaf: return a leaf of 1 if its value is 1, otherwise tree 2.
2. Symmetrically, if tree 2 is a leaf: return a leaf of 1 or tree 1.
3. Otherwise combine the four quadrant pairs recursively.
4. If the four results are leaves with equal values, return one leaf with that value; else an internal node holding them.

## Complexity

- **Time:** O(n1 + n2), each node pair is handled at most once, and a leaf stops the descent.
- **Space:** O(depth) for the recursion, plus the new nodes created.
