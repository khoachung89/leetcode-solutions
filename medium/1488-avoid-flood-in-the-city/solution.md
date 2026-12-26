# 1488. Avoid Flood in The City

**Difficulty:** Medium · **Tags:** Array, Hash Table, Binary Search, Greedy, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/avoid-flood-in-the-city/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Every day either rains on one numbered lake (filling it) or is dry. On a dry day you may empty one lake of your choice. A flood happens if it rains on a lake that is still full. Return a plan that marks rain days with `-1` and names the lake to empty on each dry day so that no flood ever happens, or an empty array if that is impossible. Any valid plan is accepted.

## Idea

A danger only exists when a lake that is already full gets rain again. At that moment we know exactly what we need: one dry day **after** the lake filled and **before** today, spent on this lake. Which one? The **earliest** free dry day in that window. Later dry days can serve every window an earlier one can (all windows that come up later end later still), so saving the later ones never hurts. Decisions are made lazily, only when a flood is about to happen, so we never waste a dry day on a lake that would not have rained again.

To find "the first unused dry day at index `>= i`" quickly, use union-find on day indexes: each day points to the next candidate; a rain day points past itself from the start, and a dry day points past itself once it is used. With path compression each lookup is almost constant time. (A sorted set of free dry days with binary search works the same way.)

Dry days that are never needed must still hold a lake number; drying any lake, for example lake 1, is harmless.

## Steps

1. Prepare `nxt[i] = i` for dry days and `i + 1` for rain days, plus a sentinel `n`.
2. Start the answer as `-1` on rain days and `1` on dry days; keep `last[lake]` = day it last filled.
3. For each rain day on `lake`:
   - if `lake` is in `last`, let `d = find(last[lake] + 1)`; if `d >= day`, return `[]`; otherwise set `answer[d] = lake` and `nxt[d] = d + 1`;
   - record `last[lake] = day`.
4. Return the answer.

## Complexity

- **Time:** O(n α(n)), practically linear.
- **Space:** O(n) for the union-find array, the map and the answer.
