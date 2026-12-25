# 3175. Find The First Player to win K Games in a Row

**Difficulty:** Medium · **Tags:** Array, Simulation · [Problem on LeetCode](https://leetcode.com/problems/find-the-first-player-to-win-k-games-in-a-row/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Players stand in a queue with distinct skill levels. The first two play, the stronger one stays at the front and the loser goes to the back. Return the original index of the first player to win `k` games in a row.

## Idea

The winner at the front simply meets the queue in its original order: player 0 against 1, the winner against 2, and so on. Losers go to the back, so they only come up again after every original player has played once. After one pass the strongest player is at the front and never loses again, so the queue never needs to be simulated beyond that.

Walk `i = 1..n-1` keeping the current champion and its streak. A stronger challenger becomes champion with streak 1; otherwise the streak grows. Return as soon as the streak reaches `k`; if the pass ends first, the champion is the strongest player, who will win forever (this also covers a huge `k`).

## Steps

1. `cur = 0`, `wins = 0`.
2. For `i` from 1: if `skills[i] > skills[cur]`, set `cur = i`, `wins = 1`; else `wins += 1`. If `wins == k`, return `cur`.
3. Return `cur`.

## Complexity

- **Time:** O(n).
- **Space:** O(1).
