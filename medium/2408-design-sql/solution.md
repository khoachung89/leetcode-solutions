# 2408. Design SQL

**Difficulty:** Medium · **Tags:** Array, Hash Table, String, Design · [Problem on LeetCode](https://leetcode.com/problems/design-sql/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Build a tiny in-memory database. It is created with table names and a column count for each table, and supports four operations: insert a row (`ins`, returning whether it worked), remove a row by id (`rmv`), read one cell (`sel`, `"<null>"` when it does not exist) and export a table as text lines `"id,v1,v2,..."` (`exp`). Row ids in each table start at 1 and grow with every successful insert; a removed id is never handed out again.

## Idea

Everything is a lookup by key, so hash maps do all the work:

- `tables`: table name to its record.
- Each record keeps the column count, the next row id, and a map from row id to the row's values.

An insert fails when the table is unknown or the row has the wrong number of values; a failed insert does not use up an id. Removing an unknown row is a no-op. `sel` checks, in order, that the table exists, the row exists and the 1-based column is in range.

For `exp` the rows must come out in increasing id order. Because ids only grow, insertion order *is* id order, so an insertion-ordered map (Python `dict`, JS `Map`) is enough; C# uses a `SortedDictionary` since `Dictionary` does not promise any order.

## Steps

1. Constructor: for each `(name, cols)` create `{cols, nextId: 1, rows: {}}`.
2. `ins(name, row)`: reject unknown tables and wrong lengths; otherwise store `rows[nextId] = row`, increment `nextId`, return true.
3. `rmv(name, rowId)`: delete `rows[rowId]` if the table and row exist.
4. `sel(name, rowId, columnId)`: return `rows[rowId][columnId - 1]` when all three exist, else `"<null>"`.
5. `exp(name)`: for each stored row, join its id and its values with commas; `[]` for an unknown table.

## Complexity

- **Time:** `ins` is O(c) to copy a row of c values (O(log r) extra in C#), `rmv` and `sel` O(1) (O(log r) in C#), `exp` O(total size of the table's text).
- **Space:** O(total number of stored values).
