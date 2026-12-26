# 406. Queue Reconstruction by Height

**Difficulty:** Medium · **Tags:** Array, Binary Indexed Tree, Segment Tree, Sorting · [Problem on LeetCode](https://leetcode.com/problems/queue-reconstruction-by-height/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each person is given as `[h, k]`: height `h`, and `k` people standing in front who are at least as tall. The list is shuffled; rebuild the original queue order.

## Idea

Shorter people are invisible to taller people's `k` counts. So place the tallest people first: when a person is placed, everyone already in the queue is at least as tall, and anyone placed later is shorter (or equal height with a larger `k`, which puts them further back) and does not change this person's count. That means each person can simply be inserted at position `k` of the partial queue. Sorting equal heights by increasing `k` makes sure an equal-height person inserted later lands behind the earlier ones.

## Steps

1. Sort by height descending, then by `k` ascending.
2. Start with an empty list; insert each person at index `k`.
3. Return the list.

## Complexity

- **Time:** O(n²) because each list insertion can shift O(n) items (sorting is O(n log n)). A Fenwick or segment tree can bring this down to O(n log² n) or O(n log n), but n is small here.
- **Space:** O(n) for the result.
