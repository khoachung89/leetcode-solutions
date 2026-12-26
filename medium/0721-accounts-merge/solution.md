# 721. Accounts Merge

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Depth-First Search, Breadth-First Search, Union-Find, Sorting · [Problem on LeetCode](https://leetcode.com/problems/accounts-merge/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Each account is a name followed by emails. Two accounts belong to the same person when they share at least one email (directly or through a chain of accounts). Merge them and return each person's name followed by all of their emails in sorted order.

## Idea

Emails are the nodes of a graph and each account links its emails together; a person is a connected component. Union-find builds the components while we read the accounts: join every email of an account to the account's first email. The name of any email in a component is the person's name.

The order of the returned accounts does not matter, but inside each account the name must come first and the emails must be sorted by character code (so `Lee_9@b.com` comes before `lee@a.com`). The tests therefore use the `unordered` judge, which only ignores the order of the outer list. C# sorts with `StringComparer.Ordinal`, because its default comparer is culture-aware and orders that pair the other way.

## Steps

1. Give every new email its own set and remember the account's name for it.
2. Union every email of an account with that account's first email.
3. Group all emails by their root.
4. For each group, sort the emails and put the name in front.

## Complexity

- **Time:** O(E log E) where E is the total number of emails (the sort dominates; union-find with path halving is nearly constant per operation)
- **Space:** O(E)
