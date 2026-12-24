# 2258. Escape the Spreading Fire

**Difficulty:** Hard · **Tags:** Array, Binary Search, Breadth-First Search, Matrix · [Problem on LeetCode](https://leetcode.com/problems/escape-the-spreading-fire/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On a grid of grass, fire and walls, you start in the top-left corner and want to reach the safehouse in the bottom-right corner. Every minute you take one step and then the fire spreads to all neighbouring grass. Find the largest number of minutes you can wait at the start and still escape (`-1` if you cannot escape at all, `10^9` if any wait works). Reaching the safehouse in the same minute as the fire still counts as a success; any other cell must be reached strictly before the fire.

## Idea

The common approach binary searches the waiting time and simulates each guess. A sharper observation avoids the search.

Run one multi-source BFS from all fire cells to get `fire[c]`, the minute the fire reaches each cell, and one BFS from the start to get `me[c]`, your shortest walking time. Walls block both.

- If you cannot reach the safehouse, the answer is `-1`. If the fire never reaches it, the fire can never reach your path either (every cell on that path is connected to the safehouse), so the answer is `10^9`.
- Otherwise let `slack = fire[dest] - me[dest]`. If it is negative, the answer is `-1`.
- On a shortest path, if the fire catches you at some cell `c` you could not beat it at the safehouse either: `fire[dest] <= fire[c] + dist(c, dest)`. So waiting `slack` minutes is safe everywhere except possibly that you and the fire step into the last cell before the safehouse together, which is forbidden there.
- The safehouse has two neighbours. If you can come through one where `fire - me` is strictly greater than `slack`, you never tie with the fire before the end and the full `slack` works. Otherwise the fire is right behind you on the final step, and you must leave one minute earlier: `slack - 1`.

## Steps

1. BFS from all fire cells over grass to fill `fire`; BFS from `(0, 0)` to fill `me` (unreached = INF).
2. Unreachable safehouse: return `-1`. Fire never arrives: return `10^9`.
3. `slack = fire[dest] - me[dest]`; if negative return `-1`.
4. If a reachable neighbour of the safehouse has `fire - me > slack`, return `slack`; otherwise return `slack - 1`.

## Complexity

- **Time:** O(m·n), two BFS passes.
- **Space:** O(m·n) for the two distance grids.
