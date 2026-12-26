# 1733. Minimum Number of People to Teach

**Difficulty:** Medium · **Tags:** Array, Hash Table, Greedy · [Problem on LeetCode](https://leetcode.com/problems/minimum-number-of-people-to-teach/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Users know some of `n` languages, and some pairs of users are friends. You may pick exactly one language and teach it to some users. Find the fewest users to teach so that every pair of friends shares at least one language.

## Idea

Friendships that already share a language are fine and can be ignored. Every other friendship must end up sharing the one taught language, so both of its users must know that language afterwards. Let `stuck` be the set of users appearing in at least one such broken friendship. For a chosen language `L`, exactly the stuck users who do not already know `L` must be taught. So we pick the `L` known by the most stuck users, and the answer is `|stuck| - max speakers`.

Users outside `stuck` never need teaching: their friendships already work.

## Steps

1. Turn each user's language list into a set.
2. For each friendship with disjoint sets, add both users to `stuck`.
3. If `stuck` is empty, return 0.
4. Count, for each language, how many stuck users know it.
5. Return `|stuck|` minus the largest count.

## Complexity

- **Time:** O(f * k + m * k), where `f` is the number of friendships, `m` the users and `k` the languages per user.
- **Space:** O(m * k) for the sets.
