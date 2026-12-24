# 913. Cat and Mouse

**Difficulty:** Hard · **Tags:** Math, Dynamic Programming, Graph Theory, Topological Sort, Memoization, Minimax, Game Theory, Zero-Sum Game · [Problem on LeetCode](https://leetcode.com/problems/cat-and-mouse/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

On an undirected graph, a mouse starts at node 1 and a cat at node 2; node 0 is a hole. They alternate moves along edges, mouse first, and each must move. The mouse wins by reaching the hole, the cat wins by landing on the mouse (the cat may never enter the hole), and a position that repeats forever is a draw. With both playing perfectly, return 1 (mouse wins), 2 (cat wins) or 0 (draw).

## Idea

A plain DFS with memoization is wrong here: the game graph has cycles, and a state that is "in progress" on the stack has no value yet. Instead, solve the game **backwards** from the positions whose result is already known (retrograde analysis, like a topological sort):

- A state is `(mouse, cat, whose turn)`. Known states: mouse on 0 (mouse wins) and mouse on the cat's node (cat wins).
- For every state keep `degree` = the number of moves the player to move still has that are not known to lose (the cat's moves into the hole do not count).
- Pop a known state and look at its parents (states one move earlier). If the result is a win for the player who moves in the parent, the parent is a win for them: they just pick this move. Otherwise this move loses for them, so decrease the parent's degree; when it reaches 0, every move loses and the parent gets this result.

States never colored are draws: neither player can force a win from them.

## Steps

1. Initialize `degree[m][c][0] = deg(m)` and `degree[m][c][1] = deg(c)` minus 1 if the cat is next to the hole.
2. Color and enqueue all states with `m = 0` (mouse wins) and `m = c > 0` (cat wins), for both turns.
3. BFS: for each popped state `(m, c, t)` with result `r`, enumerate parents: if `t` is the mouse's turn, the cat just moved, so parents are `(m, c', cat to move)` for each non-hole neighbour `c'` of `c`; otherwise `(m', c, mouse to move)` for each neighbour `m'` of `m`.
4. Skip colored parents. Color a parent with `r` if `r` is a win for its mover, or when its degree drops to 0.
5. Return the color of `(1, 2, mouse to move)`.

## Complexity

- **Time:** O(n^3): there are O(n^2) states per turn and each state's parents are visited once through O(n) neighbours.
- **Space:** O(n^2) for colors and degrees.
