# 1900. The Earliest and Latest Rounds Where Players Compete

**Difficulty:** Hard · **Tags:** Dynamic Programming, Memoization · [Problem on LeetCode](https://leetcode.com/problems/the-earliest-and-latest-rounds-where-players-compete/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Players stand in a row; each round the i-th from the front plays the i-th from the back (an odd middle player advances for free), and the winners keep their original order for the next round. Two given players beat everyone else, and every other match can go either way. Return the earliest and the latest round in which those two can meet.

## Idea

Player identities do not matter, only the state `(n, a, b)`: how many players are left and the positions of the two strong players. The two meet this round exactly when `a + b == n - 1` (0-based). Otherwise, each of the `n / 2` matches has a winner (forced when one of the strong players is in it), and each choice of winners yields a new state `((n + 1) / 2, a', b')`, where `a'` and `b'` count the winners standing before `a` and `b`. Earliest and latest are the min and max over all choices, plus one. With `n <= 28` there are at most 2^14 outcome patterns in the first round and far fewer afterwards, and memoization on `(n, a, b)` keeps repeated states cheap.

## Steps

1. Convert both players to 0-based positions `a < b`.
2. `solve(n, a, b)`: if `a + b == n - 1`, return `(1, 1)`.
3. Otherwise, for every bitmask over the `n / 2` pairs (bit set means the front player wins):
   - skip masks where a strong player would lose;
   - count winners before `a` and before `b` (include the middle player when `n` is odd);
   - recurse on `((n + 1) / 2, a', b')` and update the min and max of `round + 1`.
4. Memoize by `(n, a, b)` and return `[earliest, latest]` for the start state.

## Complexity

- **Time:** about O(2^(n/2) · n) for the first round; later rounds have at most 2^7 masks per state and few reachable states, so the total is a few hundred thousand steps.
- **Space:** O(n^3) memo entries at most, plus recursion depth O(log n).
