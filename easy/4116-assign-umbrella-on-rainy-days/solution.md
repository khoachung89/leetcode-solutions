# 4116. Assign Umbrella on Rainy Days

**Difficulty:** Easy · **Tags:** none listed · [Problem on LeetCode](https://leetcode.com/problems/assign-umbrella-on-rainy-days/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Two people share one umbrella over a sequence of days. One of them wants it on every rainy day, the other only on a rainy day that is followed by another rainy day. When both want it, the one who has had it fewer times so far gets it (ties favour Alice). Report who gets the umbrella each day.

## Idea
The rule only looks at the current day, the next day and two running counters, so a direct simulation is all that is needed. Note that Alice's need implies Bob's need (both require rain today), so there are only three situations: nobody needs it, only Bob needs it, or both need it.

## Steps
1. Keep counters `alice` and `bob`, both 0.
2. For each day `i`: Bob needs it if `rain[i] == 1`; Alice needs it if additionally `i + 1 < n` and `rain[i + 1] == 1`.
3. If Alice needs it and `alice <= bob`, give it to Alice; otherwise, if Bob needs it, give it to Bob; otherwise nobody gets it. Increase the receiver's counter.

## Complexity
- **Time:** O(n).
- **Space:** O(1) besides the output.
