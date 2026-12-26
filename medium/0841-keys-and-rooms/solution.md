# 841. Keys and Rooms

**Difficulty:** Medium · **Tags:** Depth-First Search, Breadth-First Search, Graph Theory · [Problem on LeetCode](https://leetcode.com/problems/keys-and-rooms/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Rooms `0 .. n-1` are locked except room 0, and each room holds keys to some other rooms. Decide whether starting in room 0 you can eventually get into every room.

## Idea

Treat each room as a node and each key as a directed edge from the room it lies in to the room it opens. The question is just whether every node is reachable from node 0, which a single graph search answers. Order does not matter: once a key is picked up it stays usable forever.

## Steps

1. Mark room 0 as seen and push it on a stack.
2. Pop a room; for every key in it whose room is not seen yet, mark that room and push it.
3. Count the rooms marked along the way.
4. Return whether the count equals `n`.

## Complexity

- **Time:** O(n + k), where k is the total number of keys: each room is popped once and each key looked at once.
- **Space:** O(n) for the seen flags and the stack.
