# 2225. Find Players With Zero or One Losses

**Difficulty:** Medium · **Tags:** Array, Hash Table, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/find-players-with-zero-or-one-losses/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each match is recorded as `[winner, loser]`. Among players who played at least once, return two sorted lists: those who never lost, and those who lost exactly once.

## Idea

Only the number of losses per player matters. Count them in a hash map, making sure that winners are also recorded (with 0 losses) so that players who never lost are not forgotten. Then filter the map by count and sort each list.

## Steps

1. For each match, ensure the winner is in the map (count 0 if new) and add 1 to the loser's count.
2. Collect players with count 0 and with count 1.
3. Sort both lists and return them.

## Complexity

- **Time:** O(m + p log p), for `m` matches and `p` distinct players.
- **Space:** O(p).

Since player ids are at most 10^5, an array of counts plus a final scan over ids gives the lists already sorted, in O(m + maxId).
