# 1606. Find Servers That Handled Most Number of Requests

**Difficulty:** Hard · **Tags:** Array, Heap (Priority Queue), Simulation, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/find-servers-that-handled-most-number-of-requests/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

`k` servers sit in a circle. Request `i` arrives at a given time and keeps a server busy for a given duration. It goes to server `i % k` if that one is free, otherwise to the next free server going round the circle; if all are busy it is dropped. Return the ids of the servers that handled the most requests, in any order.

## Idea

Simulate, but make the two questions fast:

1. **Which servers have become free by now?** Keep busy servers in a min-heap keyed by the time they finish. Before handling a request, pop everything finished at or before its arrival.
2. **Which free server is the first at or after `i % k` on the circle?** The usual answer is an ordered set with a "ceiling" lookup. A heap can do it too with a small trick: store a free server not by its id but by a *virtual id* `v >= i` with `v % k == id`, namely `i + (id - i) mod k`. For the current request, the virtual ids in `[i, i + k)` are laid out in exactly the circular order that starts at `i % k`, so the smallest virtual id is the server we want, and `v % k` gives its real id.

Servers that stayed free from an earlier request keep their older virtual ids. They remain correct: each request takes the smallest one, so an old entry is always handed out before the counter `i` passes it (a brute-force simulation agrees on thousands of random inputs). This keeps all four languages on the same plain-heap algorithm, which matters for JavaScript and TypeScript, which have no built-in ordered set.

Count the requests per server and return every server with the maximum count.

## Steps

1. Put `0..k-1` in the `free` min-heap; `busy` is an empty min-heap of `(finish time, id)`.
2. For request `i` at time `t` with duration `d`:
   - pop every busy server with finish time `<= t` and push `i + (id - i) mod k` into `free`;
   - if `free` is empty, skip the request;
   - otherwise pop `v`, let `id = v % k`, add one to its count and push `(t + d, id)` into `busy`.
3. Return the ids whose count equals the largest count.

## Complexity

- **Time:** O(n log k + k): each request pushes and pops each heap at most once, and both heaps hold at most k servers.
- **Space:** O(k).

Finish times reach 2 · 10^9, so C# keeps them in `long`.
