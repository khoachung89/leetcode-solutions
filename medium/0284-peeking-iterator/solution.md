# 284. Peeking Iterator

**Difficulty:** Medium · **Tags:** Array, Design, Iterator · [Problem on LeetCode](https://leetcode.com/problems/peeking-iterator/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Wrap an existing iterator, which only offers `next()` and `hasNext()`, in a class that also supports `peek()`: look at the element `next()` would return, without consuming it.

## Idea

The underlying iterator cannot un-read an element, so once we look at it we must remember it ourselves. The simplest invariant: **always stay exactly one element ahead.**

- The wrapper keeps `buffer` (the element that `next()` will return) and `has` (whether such an element exists).
- The constructor reads the first element into the buffer.
- `peek()` returns the buffer; `hasNext()` returns `has`; neither touches the underlying iterator.
- `next()` returns the buffer and refills it from the underlying iterator.

Because the buffer is filled eagerly, there is no "have I peeked yet?" flag to get wrong, and every method is O(1).

Language notes. Python, JavaScript and TypeScript use LeetCode's `Iterator` interface (`hasNext()`, `next()`), provided by `tools/` and built by the harness from the input array. In C#, LeetCode passes an `IEnumerator<int>` that already points at the first element (`MoveNext()` was called once), so the constructor reads `Current` directly and `Next()` refills the buffer with `MoveNext()`; the harness builds the enumerator the same way.

The follow-up asks for a generic version: nothing here depends on the element type, so the same class works for any `T` (in C# `PeekingIterator<T>`).

## Steps

1. Constructor: `has = iterator.hasNext()`; if true, `buffer = iterator.next()`.
2. `peek()`: return `buffer`.
3. `next()`: remember `buffer`; set `has = iterator.hasNext()` and, if true, `buffer = iterator.next()`; return the remembered value.
4. `hasNext()`: return `has`.

## Complexity

- **Time:** O(1) per operation.
- **Space:** O(1) besides the underlying iterator.
