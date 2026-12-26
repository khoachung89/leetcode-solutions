# 1046. Last Stone Weight

**Difficulty:** Easy · **Tags:** Array, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/last-stone-weight/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Repeatedly take the two heaviest stones and smash them together: equal stones both vanish, otherwise only their difference survives as a new stone. Return the weight of the stone left at the end, or 0 if none is left.

## Idea

Every round needs the two largest values of a changing collection, and adds at most one value back. That is exactly what a max-heap supports in O(log n) per operation, so we simply simulate.

## Steps

1. Put all weights into a max-heap (Python and C# negate weights to use their min-heaps).
2. While at least two stones remain, pop `a` (largest) and `b` (second largest); if `a != b`, push `a - b`.
3. Return the remaining stone, or 0 if the heap is empty.

## Complexity

- **Time:** O(n log n): each round removes at least one stone, and each heap operation is O(log n).
- **Space:** O(n) for the heap.
