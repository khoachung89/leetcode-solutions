# 649. Dota2 Senate

**Difficulty:** Medium · **Tags:** String, Greedy, Queue · [Problem on LeetCode](https://leetcode.com/problems/dota2-senate/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Senators of two parties, `R` and `D`, act in a fixed circular order. On their turn a senator still in play either bans one opponent for the rest of the game or, if only their own party remains, declares victory. Assuming everyone plays optimally, say which party wins.

## Idea

The best move is always to ban the **next** opponent who would act: that is the opponent who would otherwise hurt your side soonest, and banning anyone later is never better.

Put the indices of each party in its own queue. Compare the two fronts: the one with the smaller index acts first, bans the other front, and comes back for the next round with index `i + n` (so it stays after everyone still waiting in this round). The party whose queue empties first loses.

## Steps

1. Fill queue `R` and queue `D` with the positions of each party's senators.
2. While both are non-empty, pop `r` and `d`. If `r < d`, push `r + n` onto `R`; otherwise push `d + n` onto `D`.
3. Return `Radiant` if `R` is non-empty, else `Dire`.

## Complexity

- **Time:** O(n): each comparison removes one senator for good.
- **Space:** O(n) for the queues.
