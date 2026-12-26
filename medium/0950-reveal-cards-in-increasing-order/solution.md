# 950. Reveal Cards In Increasing Order

**Difficulty:** Medium · **Tags:** Array, Queue, Sorting, Simulation · [Problem on LeetCode](https://leetcode.com/problems/reveal-cards-in-increasing-order/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Cards are revealed by repeatedly taking the top card and then moving the next top card to the bottom. Order a deck of distinct cards so that this process reveals them in increasing order.

## Idea

The process never looks at card values: which *position* gets revealed first, second, and so on depends only on the deck size. So simulate the process on positions `0..n-1` with a queue. The k-th position to come out must hold the k-th smallest card.

## Steps

1. Sort the cards.
2. Fill a queue with positions `0..n-1`.
3. For each card in increasing order: pop the front position and place the card there; then, if the queue is not empty, move the next front position to the back.
4. Return the filled array.

## Complexity

- **Time:** O(n log n) for the sort; the simulation is O(n).
- **Space:** O(n) for the queue and the result.
