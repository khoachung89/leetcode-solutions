# 3527. Find the Most Common Response

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/find-the-most-common-response/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each day has a list of survey answers, possibly with repeats. After dropping repeats inside each day, find the answer that appears on the most days; on a tie, return the alphabetically smallest one.

## Idea

Removing repeats per day means a response counts at most once per day, so "frequency" becomes "number of days it appears on". Turn each day into a set, count with a hash map, and pick the maximum with the tie-break on the string itself.

## Steps

1. For each day, iterate over the set of its responses and add one to each count.
2. Scan the map; keep the response with the larger count, or the smaller string when counts tie.
3. Return it.

C# compares with `string.CompareOrdinal` so the order is plain character order, the same as Python and JavaScript.

## Complexity

- **Time:** O(L), where L is the total length of all responses (hashing every string once).
- **Space:** O(L) for the sets and the map.
