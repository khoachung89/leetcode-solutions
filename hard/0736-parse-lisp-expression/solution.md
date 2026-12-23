# 736. Parse Lisp Expression

**Difficulty:** Hard · **Tags:** Hash Table, String, Stack, Recursion · [Problem on LeetCode](https://leetcode.com/problems/parse-lisp-expression/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Evaluate an expression in a small Lisp-like language with integers, variables and the forms `add`, `mult` and `let` (which assigns variables in order and then evaluates its last expression), where an inner `let` scope shadows outer ones.

## Idea

The grammar is recursive, so a recursive-descent parser that evaluates as it reads is the natural fit. Scopes form a stack of maps: `let` pushes a map, assignments go into the top map, lookups search from the top down, and the map is popped when the `let` closes. Inside a `let`, a token that starts with a lowercase letter is an assignment unless it is directly followed by `)`, in which case it is the final expression.

## Steps

1. Keep a position in the string and a stack of scope maps.
2. `parse()`: if the current character is not `(`, read a token and return its integer value or look it up in the scopes.
3. Otherwise read the keyword. For `add` / `mult`, parse two sub-expressions and combine them.
4. For `let`, push a scope; while the next token is a variable name not followed by `)`, parse its value and store it; then parse the final expression, pop the scope and return the value.

## Complexity

- **Time:** O(n · d) where d is the nesting depth (variable lookups may search every scope)
- **Space:** O(n) for the recursion and the scopes
