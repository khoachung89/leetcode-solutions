# 2410. Maximum Matching of Players With Trainers

**Difficulty:** Medium · **Tags:** Array, Two Pointers, Greedy, Sorting · [Problem on LeetCode](https://leetcode.com/problems/maximum-matching-of-players-with-trainers/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each player has an ability and each trainer a capacity; a player can train with a trainer whose capacity is at least the player's ability, and each person is used at most once. Return the largest number of such pairs.

## Idea

Sort both lists. Walk the trainers from weakest to strongest and give each one the weakest player still waiting, if that player fits. A trainer who cannot take the weakest waiting player can take nobody, so skipping it loses nothing; and matching the weakest player with the weakest capable trainer leaves the strongest trainers for the harder players. This exchange argument makes the greedy optimal.

## Steps

1. Sort `players` and `trainers` ascending.
2. Keep a pointer `i` to the weakest unmatched player.
3. For each trainer `t`: if `players[i] <= t`, match them and move `i`.
4. Return `i`, the number of matched players.

## Complexity

- **Time:** O(n log n + m log m) for sorting.
- **Space:** O(1) extra besides the sort.
