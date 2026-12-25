# 804. Unique Morse Code Words

**Difficulty:** Easy · **Tags:** Array, Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/unique-morse-code-words/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each lowercase letter has a Morse code. Write every word as the concatenation of its letters' codes and count how many different encodings appear.

## Idea

Different words can collide once encoded, because the codes have no separators. Just build each encoding and put it in a set; the set size is the answer.

## Steps

1. Keep the 26 codes in a table indexed by letter.
2. For each word, join the codes of its letters.
3. Add the result to a hash set and return the set size.

## Complexity

- **Time:** O(L), where L is the total number of letters (each code has at most 4 symbols).
- **Space:** O(L) for the stored encodings.
