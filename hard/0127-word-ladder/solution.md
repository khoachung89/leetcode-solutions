# 127. Word Ladder

**Difficulty:** Hard · **Tags:** Hash Table, String, Breadth-First Search, Bidirectional Search · [Problem on LeetCode](https://leetcode.com/problems/word-ladder/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Two words are neighbours when they differ in exactly one letter. Moving only through dictionary words, find how many words the shortest chain from the begin word to the target contains (both ends included), or 0 if no chain exists.

## Idea

This is a shortest path in an unweighted graph whose nodes are words, so breadth-first search is the tool. Neighbours are found by trying all 26 letters at each position and checking a hash set, which costs O(26 * L) per word rather than scanning the whole dictionary.

Plain BFS from the start already works. Searching from **both ends at once** is faster: keep one frontier around the begin word and one around the target, and always expand the smaller one. The two searches each cover about half the distance, so far fewer words get visited when the graph branches a lot. As soon as a newly generated word belongs to the other frontier, the two halves meet and the chain length is known.

`length` counts the words of the chain between the two frontiers; each expansion adds one word, and the meeting adds the final link.

## Steps

1. If the target is not in the dictionary, return 0. Remove both ends from the set of unseen words.
2. Start with `front = {begin}`, `back = {end}`, `length = 1`.
3. While both frontiers are non-empty:
   - swap so that `front` is the smaller one;
   - for every one-letter change of every word in `front`: if it is in `back`, return `length + 1`; if it is unseen, mark it seen and put it in the next frontier;
   - replace `front` with the next frontier and add 1 to `length`.
4. Return 0.

## Complexity

- **Time:** O(N * L * 26), where N is the dictionary size and L the word length; each word enters a frontier at most once.
- **Space:** O(N * L) for the sets.
