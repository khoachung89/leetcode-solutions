# 68. Text Justification

**Difficulty:** Hard · **Tags:** Array, String, Simulation · [Problem on LeetCode](https://leetcode.com/problems/text-justification/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Lay out a list of words as lines of exactly `maxWidth` characters. Each line holds as many words as fit (with at least one space between neighbours). On every line except the last, spread the spaces so the text touches both edges, giving any leftover spaces to the leftmost gaps. The last line, and any line holding a single word, is left-aligned and padded with spaces on the right.

## Idea

There is no search here; the rules decide everything, so the job is careful simulation in two parts.

**Packing.** Starting from word `i`, keep adding word `j` while `width + 1 + len(words[j]) <= maxWidth`, where `width` counts the words taken so far plus one space between each. Taking as many as fit is exactly what the rules ask for.

**Spacing.** For a line with `gaps = count - 1` gaps and `letters` characters of words, there are `spaces = maxWidth - letters` spaces to place. Every gap gets `base = spaces // gaps`, and the first `extra = spaces % gaps` gaps get one more, which puts the surplus on the left.

```
maxWidth = 16, words "This" "is" "an"  -> letters 8, spaces 8, gaps 2
base 4, extra 0  ->  "This····is····an"
words "example" "of" "text" -> letters 13, spaces 3, gaps 2
base 1, extra 1  ->  "example··of·text"
```

The two special cases (last line, single word) share one rule: join with single spaces and pad on the right. A single word has no gaps, so dividing by `gaps` would fail anyway.

## Steps

1. `i = 0`. While `i < n`:
   1. Pack words `[i, j)` greedily, tracking `width`.
   2. If `j == n` or the line has one word, join with `" "` and pad right to `maxWidth`.
   3. Otherwise compute `base` and `extra` and build the line gap by gap.
   4. `i = j`.
2. Return the lines.

## Complexity

- **Time:** O(total characters of the output), i.e. O(L · maxWidth) for L lines; each word is looked at a constant number of times.
- **Space:** O(maxWidth) besides the output.
