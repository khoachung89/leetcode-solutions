# 1839. Longest Substring Of All Vowels in Order

**Difficulty:** Medium · **Tags:** String, Sliding Window · [Problem on LeetCode](https://leetcode.com/problems/longest-substring-of-all-vowels-in-order/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

The string contains only vowels. Find the longest contiguous piece whose letters never go down alphabetically and which uses all five vowels; return its length, or 0 if there is none.

## Idea

Because the letters must never decrease, a valid piece lives inside a maximal non-decreasing run, and the longest valid piece inside such a run is the whole run. A run that only goes up through `a < e < i < o < u` contains all five vowels exactly when it climbed four times, so counting the number of distinct letters as the run grows is enough.

## Steps

1. Keep `length` (size of the current non-decreasing run) and `distinct` (how many different letters it holds), both 1 at the start.
2. For each next letter: if it is not smaller than the previous one, extend the run (`length += 1`) and, if it is strictly larger, add a new kind (`distinct += 1`).
3. Otherwise a drop starts a new run: reset both to 1.
4. Whenever `distinct == 5`, update the answer with `length`.

## Complexity

- **Time:** O(n), one pass.
- **Space:** O(1).
