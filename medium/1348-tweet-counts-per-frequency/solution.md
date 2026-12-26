# 1348. Tweet Counts Per Frequency

**Difficulty:** Medium · **Tags:** Hash Table, String, Binary Search, Design, Sorting, Ordered Set · [Problem on LeetCode](https://leetcode.com/problems/tweet-counts-per-frequency/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a class that records tweets (a name and a time in seconds) and, for a name and a closed time range, reports how many tweets fall into each consecutive chunk of a minute, an hour or a day, starting at the range's start. The last chunk may be cut short by the range's end.

## Idea

Keep, for each tweet name, its times in a sorted list. A query then:

- sizes the answer: with chunk length `size` (60, 3600 or 86400), there are `(end - start) / size + 1` chunks (integer division), all starting at 0;
- binary-searches for the first time `>= start` and the first time `> end`, so only the tweets inside the range are touched;
- drops each such time into chunk `(time - start) / size`.

Duplicate times are separate tweets, so they all stay in the list.

## Steps

1. `recordTweet(name, time)`: insert `time` into `name`'s sorted list at its binary-search position.
2. `getTweetCountsPerFrequency(freq, name, start, end)`: pick `size` from `freq` and create the zeroed answer.
3. Find `lo` = first index with time `>= start` and `hi` = first index with time `> end`.
4. For each index in `[lo, hi)`, increment chunk `(time - start) / size`.
5. Return the counts (all zeros for an unknown name).

## Complexity

- **Time:** `recordTweet` O(n) for the list insertion (O(log n) to find the spot); a query O(log n + k + c) for `k` tweets in range and `c` chunks.
- **Space:** O(n) for all recorded times.
