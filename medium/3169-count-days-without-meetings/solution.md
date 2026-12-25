# 3169. Count Days Without Meetings

**Difficulty:** Medium · **Tags:** Array, Sorting · [Problem on LeetCode](https://leetcode.com/problems/count-days-without-meetings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Days are numbered `1..days` and each meeting occupies an inclusive range of days (meetings may overlap). Count the days on which no meeting takes place.

## Idea

`days` can be up to 10^9, so marking days one by one is out. Instead count the days that are covered: sort the meetings by start and merge overlapping ranges into disjoint blocks, adding each block's length once. The free days are `days` minus that total. Two ranges belong to the same block when the next start is not past the current block's end.

## Steps

1. Sort meetings by start day.
2. Keep the current block `[curStart, curEnd]` (empty at first: `curEnd = -1`, `curStart = 0`, length 0).
3. For each meeting: if it starts after `curEnd`, add the block's length and open a new block; otherwise stretch `curEnd`.
4. Add the last block and return `days - covered`.

## Complexity

- **Time:** O(m log m) for sorting `m` meetings.
- **Space:** O(1) beyond the sort.
