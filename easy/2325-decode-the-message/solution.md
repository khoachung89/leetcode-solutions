# 2325. Decode the Message

**Difficulty:** Easy · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/decode-the-message/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

A key sentence defines a substitution cipher: the distinct letters of the key, in the order they first appear, stand for `a`, `b`, `c`, ... in turn. Use that table to decode a message; spaces stay spaces.

## Idea

Only the **first** occurrence of each letter in the key matters. Walk the key once, and whenever a letter has not been assigned yet, give it the next plain letter. Then translate the message character by character.

## Steps

1. Start a table that maps a space to a space.
2. For each character of the key that is not a space and not yet in the table, map it to the next unused letter (`a`, then `b`, ...).
3. Build the answer by looking up every character of the message.

## Complexity

- **Time:** O(|key| + |message|).
- **Space:** O(1) for the 26-entry table (plus the output string).
