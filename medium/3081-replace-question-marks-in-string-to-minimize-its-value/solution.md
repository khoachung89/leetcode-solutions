# 3081. Replace Question Marks in String to Minimize Its Value

**Difficulty:** Medium · **Tags:** Hash Table, String, Greedy, Sorting, Heap (Priority Queue), Counting · [Problem on LeetCode](https://leetcode.com/problems/replace-question-marks-in-string-to-minimize-its-value/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The cost of a string adds, for every position, how many earlier positions hold the same letter. Replace every `'?'` with a lowercase letter so that the cost is as small as possible, and among all such strings return the alphabetically smallest.

## Idea

The cost does not depend on order at all: a letter that appears `f` times contributes `f · (f - 1) / 2`, the number of pairs. So the task is only about **how many** of each letter we add. Adding one more copy of a letter that already appears `f` times raises the cost by `f`, so each `'?'` should go to the letter with the current smallest count (the cheapest increase), the smaller letter on ties. This greedy is optimal because the marginal costs of a letter only grow.

That decides the multiset of letters for the `'?'` positions. Any placement of that multiset has the same cost, so to get the smallest string we sort the chosen letters and fill the `'?'` positions from left to right.

## Steps

1. Count the letters already present.
2. For each `'?'`, pick the letter with the lowest count (smallest letter on ties), add 1 to its count and remember it.
3. Sort the picked letters and write them into the `'?'` positions in order.

## Complexity

- **Time:** O(26 · q + q log q + n), with `q` the number of question marks.
- **Space:** O(n) for the output.
