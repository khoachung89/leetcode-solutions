# 1872. Stone Game VIII

**Difficulty:** Hard · **Tags:** Array, Math, Dynamic Programming, Minimax, Prefix Sum, Game Theory, Zero-Sum Game · [Problem on LeetCode](https://leetcode.com/problems/stone-game-viii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two players alternate on a row of stones (values may be negative). On a turn a player takes the leftmost `x >= 2` stones, adds their total to their own score and puts back one stone of that total at the left end. The game stops when one stone remains. The first player maximises and the second minimises (first score minus second score); return that difference under optimal play.

## Idea

The stone put back always carries the sum of everything merged so far, so after any number of moves the leftmost stone equals a **prefix sum** of the original row. A move therefore just picks an original index `i` greater than the previous one and scores `prefix[i]`. The state is only "the smallest index the next move may end at".

Let `best(i)` be the best score difference for the player to move when the next merge may end at any index `>= i`. Ending at `i` gives `prefix[i] - best(i + 1)`; ending later gives `best(i + 1)`. So `best(i) = max(best(i + 1), prefix[i] - best(i + 1))`, and ending at the last index finishes the game, so `best(n - 1) = prefix[n - 1]`. The first move must take at least two stones, so the answer is `best(1)`. Only one value is carried, which turns the minimax into a single backward sweep.

## Steps

1. Build the prefix sums.
2. `best = prefix[n - 1]`.
3. For `i = n - 2` down to 1: `best = max(best, prefix[i] - best)`.
4. Return `best`.

## Complexity

- **Time:** O(n).
- **Space:** O(n) for the prefix sums (O(1) is possible by sweeping from the total).
