# 591. Tag Validator

**Difficulty:** Hard · **Tags:** String, Stack · [Problem on LeetCode](https://leetcode.com/problems/tag-validator/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Check a code snippet against a small XML-like grammar: the whole snippet must be one closed tag; tag names are 1 to 9 upper-case letters; start and end tags must nest properly; CDATA sections (`<![CDATA[ ... ]]>`) hold raw text that is never parsed; and a lone `<` that does not open a valid tag or CDATA makes the snippet invalid.

## Idea

Nesting tags is the bracket-matching problem with names instead of brackets, so a stack of open tag names does the matching. The hard part is the order of the checks while scanning left to right. At every position decide what starts here, testing the most specific pattern first: CDATA (`<![CDATA[`), then an end tag (`</`), then a start tag (`<`), else plain text. CDATA must be tested before the tag cases because it also begins with `<`. One extra rule closes the "single outer tag" requirement: once the stack becomes empty after position 0, nothing more may follow.

## Steps

1. Scan with index `i` and an empty stack. At each step, if `i > 0` and the stack is empty, return `false`.
2. CDATA start: needs an open tag; jump past the first `]]>` after it (missing means `false`).
3. `</`: read the name up to the next `>`; it must equal the stack top; pop.
4. `<`: read the name up to the next `>`; it must be 1 to 9 letters `A`-`Z`; push.
5. Any other character: needs an open tag; move on by one.
6. At the end, the snippet is valid only if it was non-empty and the stack is empty.

## Complexity

- **Time:** O(n): every character is passed once (each `find` starts where the scan is).
- **Space:** O(n) for the stack of names.
