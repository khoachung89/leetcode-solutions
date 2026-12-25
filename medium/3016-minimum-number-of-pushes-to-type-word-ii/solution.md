# 3016. Minimum Number of Pushes to Type Word II

**Difficulty:** Medium · **Tags:** Hash Table, String, Greedy, Sorting, Counting · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-pushes-to-type-word-ii/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Eight phone keys (2 to 9) can be given any disjoint sets of letters. A letter in position `p` of its key's list costs `p` presses. Choose the assignment so that typing the given word costs as few presses as possible, and return that cost.

## Idea

There are exactly 8 slots that cost 1 press, 8 that cost 2, 8 that cost 3 and 2 more that cost 4. Only the letter frequencies matter, so the cheapest slots should go to the letters used most often: sort the frequencies in decreasing order and hand out slots in that order. Any swap that gives a rarer letter a cheaper slot can only raise the total (exchange argument).

## Steps

1. Count each letter of `word`.
2. Sort the 26 counts in decreasing order.
3. The count at index `i` pays `i // 8 + 1` presses per occurrence; sum `count * (i // 8 + 1)`.

## Complexity

- **Time:** O(n + 26 log 26) = O(n).
- **Space:** O(1), a fixed array of 26 counts.
