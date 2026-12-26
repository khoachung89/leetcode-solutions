# 1410. HTML Entity Parser

**Difficulty:** Medium · **Tags:** Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/html-entity-parser/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Replace the six known HTML entities (`&quot;`, `&apos;`, `&amp;`, `&gt;`, `&lt;`, `&frasl;`) in a text by the characters they stand for, leaving everything else, including unknown entities, untouched.

## Idea

The trap is chained replacement: calling a library "replace all" once per entity can turn `&amp;gt;` into `&gt;` and then into `>`, but the correct output is `&gt;` because each piece of the original text is decoded at most once. A single left-to-right scan avoids this: at every `&` try the six entities at that position; on a match emit the character and jump past the entity, otherwise emit `&` and move one step. Output characters are never re-read.

## Steps

1. Walk the text with index `i`, building the output.
2. If `text[i]` is `&`, check whether one of the entities starts at `i`. If so, append its character and advance by the entity's length; if not, append `&` and advance by one.
3. Any other character is copied as is.
4. Join and return the output.

## Complexity

- **Time:** O(n · k) where k is the total length of the entity list, a constant, so O(n).
- **Space:** O(n) for the output.
