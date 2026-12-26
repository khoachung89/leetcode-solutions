# 1600. Throne Inheritance

**Difficulty:** Medium · **Tags:** Hash Table, Tree, Depth-First Search, Design · [Problem on LeetCode](https://leetcode.com/problems/throne-inheritance/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a class that records a royal family: births (a parent gets a new, youngest child) and deaths, and on request lists the living people in line for the throne. The line starts at the king, and each person is followed by their own children from oldest to youngest, each with that child's descendants before the next sibling.

## Idea

That line is exactly a **preorder traversal** of the family tree with children kept in birth order. Births are frequent and the order is requested rarely, so store the tree as a map from each name to its list of children and only walk it when asked. A death does not change the shape of the tree (a dead person's descendants keep their place), so just mark the name as dead and skip it during the walk.

## Steps

1. Constructor: remember the king and give them an empty child list; keep an empty `dead` set.
2. `birth(parent, child)`: append `child` to `parent`'s list and give `child` an empty list.
3. `death(name)`: add `name` to `dead`.
4. `getInheritanceOrder()`: walk the tree in preorder with an explicit stack (push children youngest first so the oldest comes out next), adding every person not in `dead`.

The explicit stack avoids deep recursion: a long chain of single children could otherwise overflow the call stack.

## Complexity

- **Time:** O(1) for `birth` and `death`; O(N) for `getInheritanceOrder`, N being everyone ever born.
- **Space:** O(N) for the tree, the dead set and the stack.
