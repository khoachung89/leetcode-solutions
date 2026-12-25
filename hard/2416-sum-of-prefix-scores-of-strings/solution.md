# 2416. Sum of Prefix Scores of Strings

**Difficulty:** Hard · **Tags:** Array, String, Trie, Counting · [Problem on LeetCode](https://leetcode.com/problems/sum-of-prefix-scores-of-strings/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

For every word in a list, look at each of its non-empty prefixes, count how many words in the list start with that prefix, and add those counts up. Return the sum for each word.

## Idea

"How many words start with this prefix" is exactly what a trie counts if every node remembers how many inserted words walked through it. Insert all words once, adding 1 to the counter of every node on each word's path. Then a word's answer is the sum of the counters along its own path: the node at depth `d` stands for the word's prefix of length `d`, and its counter is that prefix's score.

Hashing every prefix string would also work but costs O(L^2) per word to build the strings; the trie shares the work.

## Steps

1. Build a trie. For each word, walk from the root, creating missing children, and add 1 to `count` of each node visited (not the root).
2. For each word, walk its path again and add up the `count` values.
3. Return the sums in input order.

The implementations store the trie in flat arrays (child index table plus counter array) to keep it fast.

## Complexity

- **Time:** O(L), where L is the total length of all words; each character is visited twice.
- **Space:** O(L * 26) for the child table (O(L) with hash-map children).
