# 1472. Design Browser History

**Difficulty:** Medium · **Tags:** Array, Linked List, Stack, Design, Doubly-Linked List, Data Stream · [Problem on LeetCode](https://leetcode.com/problems/design-browser-history/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a single-tab browser history: it starts on a home page, can visit a new URL (which wipes any forward history), and can go back or forward up to a given number of steps, stopping at either end and returning the page it lands on.

## Idea

The history is a line of pages with a cursor. Store it in an array with two indexes: `cur`, the page on screen, and `last`, the end of the history that is still reachable by going forward. Visiting writes the URL at `cur + 1` and sets `last` to that position, which drops the forward pages without deleting anything (later visits simply overwrite them). Back and forward become clamped index moves, so every operation is O(1).

## Steps

1. Start with `pages = [homepage]`, `cur = last = 0`.
2. `visit(url)`: `cur += 1`; overwrite `pages[cur]` (or append if the array is that short); set `last = cur`.
3. `back(steps)`: `cur = max(0, cur - steps)`; return `pages[cur]`.
4. `forward(steps)`: `cur = min(last, cur + steps)`; return `pages[cur]`.

Two stacks or a doubly linked list also work, but they make `back` and `forward` cost O(steps).

## Complexity

- **Time:** O(1) per operation (amortised for the append).
- **Space:** O(number of visits).
