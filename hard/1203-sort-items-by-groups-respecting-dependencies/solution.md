# 1203. Sort Items by Groups Respecting Dependencies

**Difficulty:** Hard · **Tags:** Depth-First Search, Breadth-First Search, Graph Theory, Topological Sort, Directed Acyclic Graph · [Problem on LeetCode](https://leetcode.com/problems/sort-items-by-groups-respecting-dependencies/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Order `n` items so that every "must come before" rule holds and all members of the same group sit in one unbroken block. Items without a group are free agents. Return any such order, or an empty list if none exists.

## Idea

The order has two layers: the sequence of group blocks, and the sequence of items inside each block. A rule `j before i` between items of different groups is really a rule between their groups; a rule inside one group only matters inside its block. So run two topological sorts, one on the group graph and one on the item graph. If either has a cycle there is no answer. Otherwise lay the groups out in their topological order and, inside each, list the group's items in the order the item sort produced (a sub-sequence of a valid item order respects every rule inside the group).

Treating each ungrouped item as a one-item group of its own removes the special case.

## Steps

1. Give each item with group `-1` a fresh group id `m, m + 1, ...`.
2. For every rule `j before i`, add edge `j -> i` to the item graph; if their groups differ, add `group[j] -> group[i]` to the group graph.
3. Topologically sort both graphs with Kahn's algorithm. If either sort cannot place every node, return `[]`.
4. Walk the item order and drop each item into its group's bucket.
5. Concatenate the buckets in group order.

## Complexity

- **Time:** O(n + m + E), where E is the total number of rules: each graph is built and sorted in linear time.
- **Space:** O(n + m + E) for the two graphs and the buckets.
