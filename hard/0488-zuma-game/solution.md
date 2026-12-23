# 488. Zuma Game

**Difficulty:** Hard · **Tags:** String, Dynamic Programming, Stack, Breadth-First Search, Memoization · [Problem on LeetCode](https://leetcode.com/problems/zuma-game/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A row of coloured balls (at most 16) and a hand of balls (at most 5) are given. Each move inserts one ball from the hand anywhere in the row; any group of three or more equal neighbours then vanishes, and the removals can chain. Return the fewest insertions that clear the row, or -1 if the hand cannot do it.

## Idea

The state space is small: a board string plus a multiset of hand balls. A **breadth-first search** over states finds the minimum number of moves, with a visited set on `(board, sorted hand)`.

Trying every ball at every position is too many branches, so we keep only insertions that can matter:

- Skip a hand colour already tried at this position (the hand is sorted, so repeats are adjacent).
- Skip inserting a ball right after a ball of the same colour: that board is the same as inserting it before.
- Keep an insertion if the ball matches the ball to its right (it grows a group), or if it goes **between two equal balls of another colour**. The second case looks useless but is needed: splitting a pair can let later removals join pieces in a better order (for example `RRWWRRBBRR` with hand `WB` needs it to finish in 2).

After each insertion, a stack of `(colour, count)` runs removes groups of 3 or more, including chain reactions.

## Steps

1. Sort the hand; push `(board, hand)` with 0 steps into a queue and the visited set.
2. Pop a state. For each position `i` and each distinct hand ball that passes the pruning rules, build the new board, clean it, and remove that ball from the hand.
3. If the cleaned board is empty, return `steps + 1`.
4. Otherwise enqueue unseen states with `steps + 1`.
5. If the queue empties, return -1.

## Complexity

- **Time:** bounded by the number of reachable states (boards of at most 21 balls, hands of at most 5), each expanded in O((|board| + 1) · |hand| · |board|). Small in practice.
- **Space:** proportional to the number of visited states.
