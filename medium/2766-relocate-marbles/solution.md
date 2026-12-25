# 2766. Relocate Marbles

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sorting, Simulation · [Problem on LeetCode](https://leetcode.com/problems/relocate-marbles/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Marbles sit at integer positions. Each move takes every marble standing on one position and puts them all on another. After all moves, list the positions that hold at least one marble, in increasing order.

## Idea

How many marbles stand on a spot never matters, only whether the spot is occupied. A move empties its source completely and makes its target occupied, so a set of occupied positions is all the state we need. The problem guarantees that a source is occupied when its move happens.

## Steps

1. Put all starting positions in a set.
2. For each move, remove the source from the set, then add the target (in this order, so a move onto the same spot keeps it).
3. Return the set's elements sorted.

## Complexity

- **Time:** O((n + m) + k log k), where m is the number of moves and k the number of occupied positions at the end.
- **Space:** O(n + m) for the set.
