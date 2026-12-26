# 382. Linked List Random Node

**Difficulty:** Medium · **Tags:** Linked List, Math, Reservoir Sampling, Randomized · [Problem on LeetCode](https://leetcode.com/problems/linked-list-random-node/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Given the head of a singly linked list, build an object whose `getRandom()` returns the value of a node chosen uniformly at random: every node equally likely. The follow-up asks for a method that works when the list is huge and its length is unknown, without extra memory.

## Idea

The simple answer copies the values into an array in the constructor; then `getRandom` is one random index, O(1) per call but O(n) memory. Counting the length first and walking to a random position avoids the array but needs two passes and a known length.

**Reservoir sampling** answers the follow-up in a single pass with O(1) memory. Walk the list keeping one "chosen" value; at the k-th node (counting from 1), replace the chosen value with this node's value with probability `1/k`.

Why every node ends with probability `1/n`: node k is picked at its turn with probability `1/k`, and then must survive every later node j, each replacing it with probability `1/j`:

```
1/k * (k/(k+1)) * ((k+1)/(k+2)) * ... * ((n-1)/n) = 1/n
```

The product telescopes. The first node is always picked at its turn (`1/1`), so the result is never empty.

"With probability 1/k" means drawing a random integer in `0..k-1` and testing for `0`. Each call walks the whole list, so `getRandom` is O(n); that is the price of O(1) memory and of not needing the length.

The tests check single calls with `{"$oneOf": [...]}` and `$sample` cases that call `getRandom` tens of thousands of times and check every node comes up about equally often (with duplicate values, a value's share grows with its number of nodes), using a loose bound so a correct solution practically never fails.

## Steps

1. Constructor: store `head`.
2. `getRandom()`: `chosen = 0`, `k = 0`; for each node: `k += 1`; if `random(0..k-1) == 0`, `chosen = node.val`.
3. Return `chosen`.

## Complexity

- **Time:** O(1) for the constructor, O(n) per `getRandom`.
- **Space:** O(1) extra.
