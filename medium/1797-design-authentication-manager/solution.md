# 1797. Design Authentication Manager

**Difficulty:** Medium · **Tags:** Hash Table, Linked List, Design, Doubly-Linked List · [Problem on LeetCode](https://leetcode.com/problems/design-authentication-manager/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a token store where every token lives for a fixed time-to-live. Support creating a token, extending a still-valid token (an expired or unknown one is ignored), and counting the tokens still valid at a given time. A token whose expiry equals the current time is already gone.

## Idea

The calls come with strictly increasing times, so each token created or renewed gets an expiry later than every expiry stored before it. If we keep the tokens in the order of their last generate/renew, they are therefore sorted by expiry, and the expired ones are always at the front.

So: an insertion-ordered hash map (Python `OrderedDict`, JS/TS `Map`, C# `LinkedList` plus `Dictionary`). On every call, first drop tokens from the front while their expiry is `<= currentTime`. A renew moves the token to the back with its new expiry. The count is just the map's size.

## Steps

1. Store `ttl` and an empty ordered map `token -> expiry`.
2. `evict(t)`: while the oldest entry has `expiry <= t`, remove it.
3. `generate(id, t)`: evict, then put `id` at the back with expiry `t + ttl`.
4. `renew(id, t)`: evict; if `id` is still present, move it to the back with expiry `t + ttl`.
5. `countUnexpiredTokens(t)`: evict, return the size.

## Complexity

- **Time:** O(1) amortised per call: each token is evicted at most once per insertion.
- **Space:** O(number of live tokens).
