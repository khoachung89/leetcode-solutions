# 884. Uncommon Words from Two Sentences

**Difficulty:** Easy · **Tags:** Hash Table, String, Counting · [Problem on LeetCode](https://leetcode.com/problems/uncommon-words-from-two-sentences/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A word is uncommon if it occurs exactly once in one sentence and not at all in the other. List all uncommon words of two space-separated sentences, in any order.

## Idea

The two conditions merge into one: a word is uncommon exactly when it appears once in the two sentences taken together. (Appearing twice in one sentence, or once in each, both give a count of 2 or more.) So count words across both sentences and keep those with count 1.

## Steps

1. Split both sentences on spaces and count every word in one hash map.
2. Return the words whose count is 1.

## Complexity

- **Time:** O(L), where L is the total length of the sentences.
- **Space:** O(L) for the counts.
