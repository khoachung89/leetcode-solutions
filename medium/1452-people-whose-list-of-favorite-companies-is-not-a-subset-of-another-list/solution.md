# 1452. People Whose List of Favorite Companies Is Not a Subset of Another List

**Difficulty:** Medium · **Tags:** Array, Hash Table, String · [Problem on LeetCode](https://leetcode.com/problems/people-whose-list-of-favorite-companies-is-not-a-subset-of-another-list/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each person has a list of distinct company names, and no two lists are identical. Return, in increasing order, the indices of the people whose list is not entirely contained in some other person's list.

## Idea

Turn every list into a hash set so that "is every name of A also in B?" costs O(|A|) lookups. Since names inside a list are distinct and no two lists are equal, list `i` can only be contained in a list that is strictly larger, which lets us skip most pairs with a cheap size test before doing the real check.

## Steps

1. Build a hash set for each person's list.
2. For each person `i`, look at every other person `j` whose set is strictly larger.
3. If every name of `i` is in `j`'s set, person `i` is covered; stop looking.
4. If no `j` covers `i`, add `i` to the answer. Walking `i` in order keeps the answer sorted.

## Complexity

- **Time:** O(n² · m) set lookups, where `n` is the number of people and `m` the longest list (each lookup hashes one string).
- **Space:** O(total length of all names) for the sets.
