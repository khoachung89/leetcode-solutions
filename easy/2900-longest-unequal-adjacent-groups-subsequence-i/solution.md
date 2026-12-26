# 2900. Longest Unequal Adjacent Groups Subsequence I

**Difficulty:** Easy · **Tags:** Array, String, Dynamic Programming, Greedy · [Problem on LeetCode](https://leetcode.com/problems/longest-unequal-adjacent-groups-subsequence-i/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each word carries a group label. Choose as many words as possible, keeping their original order, so that any two words that end up next to each other in the choice have different labels. Return the chosen words; any longest choice is accepted.

## Idea

Cut the label array into runs of equal neighbouring labels. Two chosen words from the same run would sit next to each other in the answer (everything between them is in the same run, so nothing between them could be chosen without breaking the rule either), so each run gives at most one word. Taking one word from every run always works, because neighbouring runs have different labels by definition. So the answer length is the number of runs, and picking the first word of each run reaches it.

## Steps

1. Walk through the words.
2. Keep a word when it is the first one or its label differs from the previous word's label.
3. Return the kept words.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1) besides the output.
