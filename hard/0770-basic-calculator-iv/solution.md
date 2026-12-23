# 770. Basic Calculator IV

**Difficulty:** Hard · **Tags:** Hash Table, Math, String, Stack, Recursion · [Problem on LeetCode](https://leetcode.com/problems/basic-calculator-iv/) · [▶ Animation](animation.html) (in Vietnamese and English, open it in a browser)

## What is asked

Simplify an arithmetic expression with integers, lower-case variables, `+`, `-`, `*` and parentheses, after replacing some variables by given values. Output the resulting polynomial as a list of terms like `"-2*a*b"`, in a fixed order: higher degree first, equal degree in lexicographic order of the variable lists, the constant last, and no terms with coefficient zero.

## Idea

Treat every sub-expression as a polynomial: a map from a term (the sorted list of its variables; the empty list is the constant) to an integer coefficient. Then `+` and `-` merge two maps, and `*` multiplies every term of one with every term of the other (concatenate and sort the variable lists, multiply the coefficients). A recursive-descent parser follows the usual precedence: an expression is terms joined by `+`/`-`, a term is factors joined by `*`, and a factor is a number, a variable (a polynomial with one term, or a constant if it has a given value) or a parenthesised expression. Finally drop zero coefficients and sort the terms by `(-degree, variable list)`.

## Steps

1. Tokenize: names and numbers, and the single characters `( ) + - *`; skip spaces.
2. Parse with `expr -> term (('+' | '-') term)*`, `term -> factor ('*' factor)*`, `factor -> number | name | '(' expr ')'`, building polynomials.
3. Substitute known variables as constants when a name is read.
4. Drop terms with coefficient 0, sort by degree descending then by variable list, and format as `coef*v1*v2...` (just `coef` for the constant).

## Complexity

- **Time:** Polynomial in the size of the output: each multiplication costs O(|p| * |q| * d log d) for `d` variables per term; the expression itself is parsed in O(length).
- **Space:** O(number of terms * degree) for the polynomials.
