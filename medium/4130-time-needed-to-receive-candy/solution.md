# 4130. Time Needed to Receive Candy

**Difficulty:** Medium · **Tags:** Math, Simulation · [Problem on LeetCode](https://leetcode.com/problems/time-needed-to-receive-candy/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked
Two queues (adults, and children with Bob standing last) are served by a bag of 12 candies every 5 minutes starting at minute 0: normally 8 to the children's queue and 4 to the adults', with any share a queue cannot use passing to the other queue. Return the minute at which Bob gets his candy.

## Idea
Both counts are at most 100, so at most about 13 bags are ever needed and we can simply replay them. Per bag, only the counts matter:

- The children's queue gets `8 + max(0, 4 - adults)` candies (its own 8 plus whatever the adults leave unused).
- The adults' queue gets `4 + max(0, 8 - children)`.

Bob is last, so he is served by the first bag whose children's share covers the whole children's queue. Before that bag, update both counts and move the clock 5 minutes.

## Steps
1. `adults = numAdults`, `children = numChildren + 1`, `time = 0`.
2. Compute `childShare = 8 + max(0, 4 - adults)`. If `children <= childShare`, return `time`.
3. Otherwise remove `min(adults, 4 + max(0, 8 - children))` adults and `childShare` children, add 5 to `time`, and repeat.

## Complexity
- **Time:** O(numChildren / 8) bags, each O(1).
- **Space:** O(1).
