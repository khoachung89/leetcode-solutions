# 1904. The Number of Full Rounds You Have Played

**Difficulty:** Medium · **Tags:** Math, String · [Problem on LeetCode](https://leetcode.com/problems/the-number-of-full-rounds-you-have-played/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Game rounds start every 15 minutes on the clock (`:00`, `:15`, `:30`, `:45`). Given a login and a logout time as `"HH:MM"`, count how many whole rounds fit inside the session. A logout earlier than the login means the session ran past midnight.

## Idea

Convert both times to minutes since midnight. If the logout is earlier, add 24 hours to it. A full round needs a start boundary at or after login and the next boundary at or before logout. So round the login **up** to a multiple of 15 and the logout **down** to a multiple of 15; the number of whole rounds between them is the difference divided by 15. If the session sits inside one round, the rounded times cross and the difference is negative, so clamp at 0.

## Steps

1. `start = minutes(login)`, `finish = minutes(logout)`; if `finish < start`, add 1440 to `finish`.
2. `first = ceil(start / 15)` computed as `(start + 14) // 15`; `last = finish // 15`.
3. Return `max(0, last - first)`.

## Complexity

- **Time:** O(1).
- **Space:** O(1).
