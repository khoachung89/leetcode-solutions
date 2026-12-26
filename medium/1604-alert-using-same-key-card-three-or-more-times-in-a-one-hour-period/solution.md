# 1604. Alert Using Same Key-Card Three or More Times in a One Hour Period

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Sorting · [Problem on LeetCode](https://leetcode.com/problems/alert-using-same-key-card-three-or-more-times-in-a-one-hour-period/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

We get a log of badge swipes (who and at what clock time, all on one day). Report, in alphabetical order, every person who swiped three or more times inside some window of at most one hour.

## Idea

Look at each person separately and sort their swipe times. If any three swipes fit in an hour, then some three *consecutive* swipes in sorted order fit too (the middle ones can only be closer). So it is enough to check, for every index `i >= 2`, whether `times[i] - times[i-2] <= 60`.

## Steps

1. Convert each `"HH:MM"` to minutes since midnight and group the minutes by name in a hash map.
2. For each name, sort its minutes.
3. If any `times[i] - times[i-2] <= 60`, add the name to the answer.
4. Sort the answer alphabetically and return it.

The comparison is inclusive: swipes at 10:00 and 11:00 are within the hour.

## Complexity

- **Time:** O(n log n) for sorting the times and the names.
- **Space:** O(n) for the grouped times.
