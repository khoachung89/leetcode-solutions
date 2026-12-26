# 355. Design Twitter

**Difficulty:** Medium · **Tags:** Hash Table, Linked List, Design, Heap (Priority Queue) · [Problem on LeetCode](https://leetcode.com/problems/design-twitter/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Design a tiny social network class `Twitter`: users post tweets, follow and unfollow each other, and ask for their news feed, which is the ids of the 10 most recent tweets written by themselves or by anyone they currently follow, newest first.

## Idea

- Give every tweet a stamp from a global counter, so "more recent" means "bigger stamp". Tweet ids themselves are not ordered in time.
- Store, per user, the list of their own tweets in posting order (already sorted by stamp) and, per user, a set of followees. Posting, following and unfollowing are O(1).
- The feed is a **k-way merge** of the sorted tweet lists of the user and their followees, read from the newest end. Put the newest tweet of each source in a max-heap keyed by stamp; pop the newest overall, then push the next older tweet from the same source. Stop after 10 pops. This touches only about `F + 10` tweets (F = number of sources) instead of all of them.

Edge cases: a user always sees their own tweets, so following oneself must not duplicate them (the solutions ignore self-follows and use a set of sources); unfollowing someone you do not follow does nothing.

## Steps

1. `postTweet(u, id)`: append `(time, id)` to `tweets[u]`, then increase `time`.
2. `follow(a, b)`: if `a != b`, add `b` to `follows[a]`. `unfollow(a, b)`: remove `b` if present.
3. `getNewsFeed(u)`:
   1. Sources = `follows[u]` plus `u`.
   2. For each source with tweets, push its last tweet (with its index) into a max-heap by stamp.
   3. Repeat up to 10 times: pop the newest, add its id to the feed, and push the previous tweet of that source if any.
   4. Return the feed.

## Complexity

- **Time:** `postTweet`, `follow`, `unfollow`: O(1). `getNewsFeed`: O(F + 10 log F) with F sources (heapify, then 10 pops and pushes).
- **Space:** O(T + E) for T tweets and E follow relations.
